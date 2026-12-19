# Audit Production-Grade: WebGL Mobile, Hydration, Theme, dan Reliabilitas Hero

Tanggal audit: 19 Desember 2026  
Repo: `/data/data/com.termux/files/home/demonzdev-portofolio`  
Branch: `preview/hero-mobile-v5`  
HEAD: `5c2d247` (`feat(hero): add full-screen mobile effect field`)  
Mode: read-only untuk source code dan Git; laporan ini adalah satu-satunya file yang diminta untuk dibuat.

---

## 1. Ringkasan Eksekutif

Implementasi mobile Hero sudah memiliki arah yang benar: breakpoint JS selaras dengan Tailwind (`max-width: 767px` vs `md: 768px`), desktop dan mobile dipisahkan, `prefers-reduced-motion` memiliki fallback gambar statis, dan transisi tema dibatasi agar tidak menimpa transform/opacity animasi.

Namun, untuk standar production-grade, ada beberapa risiko utama:

| ID | Temuan | Tingkat risiko | Status bukti |
|---|---|---|---|
| F-01 | Mobile non-reduced-motion sepenuhnya bergantung pada WebGL tanpa fallback/error boundary/context-loss handling | **Tinggi** | Fakta kode |
| F-02 | Dua kanvas WebGL aktif bersamaan di mobile; effect field menjalankan shader full-screen `fbm` 2x4 octave per piksel | **Tinggi** (risiko performa; besaran aktual belum diukur) | Fakta kode + asumsi beban |
| F-03 | Tidak ada adaptive quality berdasarkan kemampuan perangkat atau frame time | **Tinggi** untuk low-end mobile | Fakta kode |
| F-04 | `isMobile` dan `prefersReducedMotion` diinisialisasi `false` lalu baru diisi di `useEffect`; rawan memicu mount desktop/WebGL sementara | **Sedang** | Fakta kode |
| F-05 | Lifecycle resource GPU pada unmount/remount kondisional belum diverifikasi (context, texture, material) | **Sedang** | Risiko/asumsi yang perlu diuji |
| F-06 | Perubahan `blending` WebGL langsung saat tema berubah, sementara warna di-lerp; `useMemo` uniform memiliki dependency tidak lengkap | **Rendah–Sedang** | Fakta kode |
| F-07 | Perlindungan regresi desktop sudah berlapis, tetapi belum ada test otomatis untuk batas 767/768, tema, reduced-motion, dan fallback WebGL | **Sedang** | Fakta repo |
| F-08 | Untracked artifacts dan commit kosong menurunkan kebersihan rilis | **Rendah** | Fakta Git |
| F-09 | Selector transisi tema berbasis substring class dan tidak mencakup semua token | **Rendah** | Fakta kode |

**Kesimpulan:** belum direkomendasikan sebagai production hardening final sampai F-01, F-02/F-03, dan F-04 ditangani. Tidak ada perubahan yang dilakukan pada kode aplikasi, konfigurasi, commit, atau remote.

---

## 2. Bukti dan Analisis Temuan

### F-01 — Tidak ada fallback statis atau penanganan error/context loss WebGL di mobile

**Tingkat risiko:** Tinggi

**Bukti kode:**

- `src/components/sections/Hero.tsx:22-25` — `DemonzEffectField` dimuat dinamis dengan `loading: () => null`; tidak ada error boundary.
- `src/components/sections/Hero.tsx:310-334` — pada mobile non-reduced-motion dirender `DemonzEffectField` dan `DemonzLogo`; `<Image>` hanya muncul pada cabang `prefersReducedMotion`.
- `src/components/sections/Hero.tsx:53-66` — `prefersReducedMotion` default `false`.
- `src/components/canvas/DemonzLogo.tsx:407-432` dan `434-449` — dua `<Canvas>` R3F tanpa penanganan `webglcontextlost`, `webglcontextrestored`, atau error creation.
- `src/components/sections/Hero.tsx:45-51` — `webglActive` hanya mengatur kesiapan boot/preloader, bukan dukungan WebGL atau kondisi context.

**Akar masalah:**

Fallback statis dijadikan konsekuensi `prefers-reduced-motion`, bukan konsekuensi kegagalan rendering. Tidak ada pemisahan antara “pengguna memilih tanpa animasi” dan “perangkat/browser tidak mampu menjalankan WebGL”.

**Skenario kegagalan:**

1. Browser/perangkat tidak mendukung WebGL2 yang dibutuhkan Three.js modern (`three ^0.185.1`, `package.json:24`).
2. Pembuatan context gagal karena memori GPU rendah, GPU driver bermasalah, atau pengaturan browser memblokir WebGL.
3. Context hilang saat tab background, rotasi layar, atau tekanan memori (`webglcontextlost`).
4. Dependency drei/three gagal saat memuat tekstur (`useTexture`, `DemonzLogo.tsx:199`).

**Dampak pengguna:**

- Area logo/effect dapat kosong total atau Hero melempar error ke error boundary terdekat/blank.
- Tidak ada visual fallback yang setara dengan desain mobile sebelumnya.
- Pengguna low-end yang paling membutuhkan fallback justru paling berisiko mendapat halaman rusak.

**Rekomendasi:**

1. Buat capability check sebelum mount kanvas: minimal deteksi WebGL2 dan coba pembuatan context; jika gagal, render `<Image>` statis yang sama.
2. Bungkus masing-masing kanvas dengan error boundary ringan yang jatuh ke gambar statis.
3. Tangani event `webglcontextlost` (dengan `preventDefault`) dan `webglcontextrestored`; sediakan state fallback setelah context hilang.
4. Pertahankan desain, geometri, ukuran, posisi, dan animasi desktop saat WebGL tersedia; fallback hanya aktif saat gagal atau prefers-reduced-motion.

---

### F-02 — Dua kanvas WebGL dan shader full-screen di mobile berpotensi berat untuk perangkat low-end

**Tingkat risiko:** Tinggi untuk risiko performa; **besaran FPS/termal belum diukur**.

**Bukti kode:**

- `src/components/sections/Hero.tsx:310-334` — mobile merender dua komponen kanvas:
  - `DemonzEffectField` (`Hero.tsx:312-315`)
  - `DemonzLogo` (`Hero.tsx:330`)
- `src/components/canvas/DemonzLogo.tsx:418-422` — effect field:
  - `dpr={[1, 1]}`
  - `gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}`
  - `frameloop={active ? "always" : "demand"}`
- `src/components/canvas/DemonzLogo.tsx:439-444` — logo canvas:
  - `dpr={[1, 1.5]}` (hingga 1.5 di mobile)
  - `powerPreference: "high-performance"`
- `src/components/canvas/DemonzLogo.tsx:301-310` — `fbm` 4 iterasi.
- `src/components/canvas/DemonzLogo.tsx:319-334` — dua pemanggilan `fbm` (`n1`, `n2`), dua `sin`, dua `pow`, beberapa `smoothstep`/`clamp` per fragmen.
- `src/components/canvas/DemonzLogo.tsx:393` — plane effect field menutupi seluruh `viewport.width × viewport.height`.

**Akar masalah:**

Efek visual ditambahkan sebagai kanvas terpisah yang menutupi seluruh Hero, sehingga biaya render mobile menjadi:

1. biaya kanvas logo (plane 64×64 dengan tekstur WebGL), ditambah
2. biaya shader prosedural full-screen untuk seluruh area Hero.

Secara statis, shader effect memanggil `fbm` dua kali; setiap `fbm` melakukan 4 octave dan setiap `noise` melakukan beberapa sampling `hash21`. Ini adalah beban per fragmen yang nyata dan akan meningkat linear terhadap jumlah piksel yang dirender. Angka FPS tidak boleh diklaim tanpa profiling aktual.

**Skenario kegagalan:**

- Perangkat Android low-end dengan GPU lemah atau memori terbatas mengalami frame drop saat Hero terlihat.
- Peningkatan konsumsi baterai dan panas karena dua context WebGL dan `powerPreference: "high-performance"`.
- Jika context hilang atau browser membatasi jumlah context, salah satu atau kedua kanvas gagal.
- Pada layar beresolusi tinggi, `DemonzLogo` dengan `dpr` hingga 1.5 menambah pixel fill rate.

**Dampak pengguna:**

- Animasi terasa tersendat, scroll/gesture tidak responsif, atau perangkat cepat panas.
- Pengguna dapat melihat logo kosong/berkedip bila context bermasalah.

**Rekomendasi:**

1. Jangan mengubah parameter desktop yang sudah ada sebagai default.
2. Tambahkan quality tier untuk mobile:
   - low: fallback statis atau shader sangat ringan;
   - medium: satu kanvas gabungan atau pengurangan octave/resolusi effect;
   - high: perilaku saat ini.
3. Turunkan `dpr` logo mobile atau batasi area render effect berdasarkan kelas perangkat.
4. Pertimbangkan menggabungkan effect field dan logo dalam satu scene/kanvas untuk mengurangi jumlah context.
5. Tambahkan pengukuran frame time di `useFrame` (rolling average) untuk menurunkan kualitas secara otomatis bila melewati budget.
6. Hentikan/rendahkan kualitas saat `document.hidden`, `inView=false`, atau pengguna memilih hemat data/reduced-motion.

**Catatan anti-slop:** optimasi harus diukur dan dibatasi, bukan menambah complexity tanpa data. Prioritaskan fallback dan pengurangan beban yang mempertahankan desain desktop.

---

### F-03 — Tidak ada adaptive quality berdasarkan kemampuan perangkat atau beban rendering

**Tingkat risiko:** Tinggi untuk low-end mobile

**Bukti kode:**

- `src/components/sections/Hero.tsx:53-66` — hanya ada deteksi lebar layar dan `prefers-reduced-motion`; tidak ada pembacaan `navigator.deviceMemory`, `hardwareConcurrency`, `navigator.connection.saveData`, atau frame-time feedback.
- `src/components/canvas/DemonzLogo.tsx:420-422` dan `441-443` — kualitas fixed (`dpr`, frameloop, power preference).
- `src/components/canvas/DemonzLogo.tsx:376-389` — `useFrame` hanya update uniform; tidak ada monitoring biaya frame atau downgrade.

**Akar masalah:**

Kualitas rendering ditentukan hanya oleh breakpoint CSS dan preferensi motion, bukan kapasitas perangkat atau kondisi runtime.

**Skenario kegagalan:**

- Perangkat kelas bawah dan kelas atas mendapat beban shader yang sama.
- Perangkat yang mengalami thermal throttling tidak menurunkan kualitas.
- Pengguna dengan mode hemat data tetap memuat dua kanvas dan shader penuh.

**Dampak pengguna:**

- Pengalaman tidak konsisten: flagship lancar, low-end tersendat.
- Risiko battery drain dan thermal throttling lebih tinggi.

**Rekomendasi:**

- Mulai dengan quality default aman untuk mobile: effect field sederhana atau fallback statis pada perangkat yang terdeteksi lemah.
- Gunakan sinyal sederhana dan tidak invasif: `saveData`, `prefers-reduced-motion`, `deviceMemory`, `hardwareConcurrency`, WebGL capability, lalu frame-time monitoring.
- Hindari user-agent sniffing yang rapuh.
- Sediakan override/debug flag untuk QA membandingkan tier tanpa mengubah desain default desktop.

---

### F-04 — Inisialisasi `isMobile` dan `prefersReducedMotion` tidak hydration-safe dan terlambat

**Tingkat risiko:** Sedang

**Bukti kode:**

- `src/components/sections/Hero.tsx:42` — `const [isMobile, setIsMobile] = useState(false);`
- `src/components/sections/Hero.tsx:43` — `const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);`
- `src/components/sections/Hero.tsx:53-58` — `isMobile` baru diisi di `useEffect`.
- `src/components/sections/Hero.tsx:60-66` — `prefersReducedMotion` baru diisi di `useEffect`.
- `src/components/sections/Hero.tsx:292-334` — keputusan render desktop/mobile/WebGL bergantung pada dua state tersebut.

**Akar masalah:**

Nilai awal state dibuat `false` agar cocok dengan render server/first render, lalu media query dibaca setelah commit. Selama jendela tersebut, aplikasi merender asumsi “desktop + animasi diizinkan”, bukan keadaan aktual perangkat.

**Skenario kegagalan:**

1. **Di mobile:** render pertama memenuhi kondisi `!isMobile`, sehingga subtree desktop dengan `DemonzLogo` dapat dirender di dalam wrapper `hidden md:flex` (display none). Jika chunk dinamis sudah ter-cache (misalnya setelah navigasi client-side), `Canvas` desktop dapat sempat dibuat sebelum efek mengubah `isMobile` menjadi `true`.
2. **Di perangkat reduced-motion:** render pertama memakai `prefersReducedMotion=false`, sehingga cabang WebGL dapat sempat dimuat/dibuat sebelum berganti ke gambar statis.
3. **Saat resize melewati 767/768 px:** state berubah dan seluruh cabang kanvas di-unmount/di-mount ulang; perlu dipastikan tidak ada flicker atau resource leak.

**Dampak pengguna:**

- Pengguna mobile/reduced-motion dapat mengalami inisialisasi WebGL yang tidak perlu, flash singkat, atau pemakaian memori/GPU tambahan.
- Pada perangkat lambat, jendela sebelum effect berjalan bisa lebih lama, memperbesar peluang masalah.
- Ini tidak sama dengan hydration mismatch DOM (karena `useEffect` berjalan setelah hydration), tetapi tetap masalah hydration-safe initialization.

**Rekomendasi:**

- Gunakan state tiga nilai (`unknown | mobile | desktop`, `unknown | reduce | no-preference`) atau hook `useSyncExternalStore` untuk media query dengan server snapshot yang eksplisit.
- Sampai nilai media query diketahui, render fallback statis/kosong yang aman, jangan render kanvas desktop atau mobile.
- Pastikan hasil setelah mount identik dengan perilaku saat ini: desktop tetap memakai kanvas desktop dan geometri yang sama; mobile tetap memakai logo/effect sesuai preferensi.
- Uji lebar 767/768, rotasi layar, dan perubahan media query saat runtime.

---

### F-05 — Lifecycle resource GPU pada mount/unmount kondisional belum terverifikasi

**Tingkat risiko:** Sedang (butuh pembuktian runtime; jangan dianggap bug pasti)

**Bukti kode:**

- `src/components/sections/Hero.tsx:311-331` — kanvas di-mount/unmount berdasarkan `isMobile` dan `prefersReducedMotion`.
- `src/components/sections/Hero.tsx:53-66` — listener resize dan perubahan media query dapat memicu pergantian cabang.
- `src/components/canvas/DemonzLogo.tsx:199` — `useTexture(...)` pada `LogoMesh`.
- `src/components/canvas/DemonzLogo.tsx:208-215` — uniform menyimpan `uTexture`; `useMemo` memakai `[texture, initialLight]`.
- `src/components/canvas/DemonzLogo.tsx:251-259` dan `394-402` — `shaderMaterial` dibuat per Canvas.

**Akar masalah / asumsi yang perlu diuji:**

R3F dan drei umumnya menangani disposal scene/material/geometry saat Canvas unmount, tetapi aplikasi ini melakukan mount/unmount berulang saat breakpoint atau preferensi berubah. Perlu dipastikan:

- context WebGL benar-benar dilepas dan tidak menumpuk;
- tekstur cache drei tidak dipakai ulang setelah disposal;
- tidak ada listener atau frame loop yang tersisa;
- tidak ada memory leak pada navigasi berulang dan rotasi perangkat.

**Skenario kegagalan:**

- Rotasi perangkat atau resize melintasi breakpoint beberapa kali menyebabkan pembuatan context berulang.
- Context lama tertahan sehingga mencapai batas context browser.
- `useTexture` mengembalikan tekstur yang sudah di-dispose pada remount.

**Dampak pengguna:**

- Context lost, logo hilang, memory growth, atau crash tab pada sesi panjang.

**Rekomendasi:**

- Tambahkan verifikasi manual/otomatis dengan DevTools Memory dan WebGL context count.
- Jika ditemukan remount bermasalah, stabilkan lifecycle dengan mempertahankan satu Canvas atau mengelola resource secara eksplisit; jangan menambah disposal manual yang menduplikasi ownership R3F tanpa bukti.
- Dokumentasikan ekspektasi cleanup dan uji skenario resize/rotasi berulang.

---

### F-06 — Tema: transisi blending dan dependency hook

**Tingkat risiko:** Rendah–Sedang (visual/low maintainability)

**Bukti kode:**

- `src/components/canvas/DemonzLogo.tsx:368-374` — `uniforms` dibuat dengan dependency `[]`, tetapi membaca `light` untuk nilai awal `uLight`.
- `src/components/canvas/DemonzLogo.tsx:401` — `blending={light ? THREE.NormalBlending : THREE.AdditiveBlending}` berubah langsung saat render tema.
- `src/components/canvas/DemonzLogo.tsx:383-387` — `uLight` di-lerp halus.
- `src/components/canvas/DemonzLogo.tsx:257` — pola serupa pada logo.
- `src/components/theme/ThemeProvider.tsx:79-96` — timer transisi dibersihkan dan reduced-motion menonaktifkan class transisi; ini sudah baik.
- `src/components/theme/ThemeProvider.tsx:105-109` — early return tema sama; baik.
- `src/app/globals.css:82-104` — transisi tema dibatasi pada token class dan elemen tertentu.
- `src/app/globals.css:106-114` — reduced-motion memaksa durasi transisi sangat pendek.

**Akar masalah:**

- `useMemo` dengan dependency kosong sengaja menjaga uniform tetap stabil, tetapi melanggar aturan dependency React dan membingungkan maintainer. `lightRef` membuat perilaku runtime benar, tetapi solusi lebih bersih adalah inisialisasi ref/state eksplisit atau polakan yang sama dengan `LogoMesh`.
- `blending` adalah state WebGL yang berubah seketika, sedangkan warna di-lerp; pada pergantian tema dapat ada perbedaan visual sesaat.
- Selector `[class*="..."]` hanya menangkap class Tailwind tertentu; token seperti `border-border` atau komponen custom lain mungkin tidak ikut transisi.

**Skenario kegagalan:**

- Toggle tema cepat menghasilkan pop blending atau elemen tertentu berubah warna tanpa transisi.
- `eslint` exhaustive-deps dapat memberi warning; di masa depan refactor dapat salah mengubah dependency dan mereset animasi.

**Dampak pengguna:**

- Kosmetik: transisi tema kurang konsisten, bukan kegagalan fungsi utama.

**Rekomendasi:**

- Pertahankan perilaku saat ini sebagai baseline; perbaiki dependency hook secara minimal tanpa mereset `uTime`/`uProgress` saat tema berubah.
- Bila diperlukan, transisikan parameter blending melalui uniform/shader control, atau terima perubahan instan dengan dokumentasi.
- Perluas selector token secara eksplisit berbasis token CSS, bukan substring class yang rapuh.

---

### F-07 — Perlindungan regresi desktop dan cakupan QA

**Tingkat risiko:** Sedang

**Bukti kode:**

- `src/components/sections/Hero.tsx:292-307` — desktop wrapper `hidden md:flex`, logo hanya saat `!isMobile`.
- `src/components/sections/Hero.tsx:309-334` — mobile wrapper `flex md:hidden`, konten hanya saat `isMobile`.
- `src/components/sections/Hero.tsx:310` — mobile wrapper `pointer-events-none overflow-hidden`.
- `src/components/sections/Hero.tsx:318-331` — logo mobile ukuran `min(86vw,400px,51.4svh)`, rasio `454/512`, `mobileFit`.
- `src/app/globals.css:144-158` — `.hero-mobile-artifact` blend/opacity/filter dan `pointer-events: none !important`.
- `package.json:5-9` — hanya script dev/build/start/lint; tidak ada test e2e/unit yang terlihat.

**Fakta positif:**

- Breakpoint JS `(max-width: 767px)` selaras dengan Tailwind `md` 768px.
- Efek mobile hanya dirender pada `isMobile && !prefersReducedMotion`.
- `active` mempertimbangkan `inView && webglActive`.
- Pointer events pada artifact mobile dicegah agar tidak memblokir CTA.
- Perubahan mobile tidak mengubah ukuran/posisi/geometri desktop.

**Akar masalah:**

Tidak ada regression test untuk kombinasi viewport, media query, tema, dan WebGL. Verifikasi saat ini bergantung pada inspeksi dan manual QA.

**Skenario kegagalan:**

- Perbaikan fallback/adaptive quality tanpa sengaja mengubah tampilan desktop.
- Perubahan breakpoint di masa depan membuat mobile dan desktop sama-sama tampil atau sama-sama hilang di 767/768px.
- Efek blur/blend atau filter light theme menurunkan kontras teks di mobile.

**Dampak pengguna:**

- Regresi visual pada desktop atau mobile tidak terdeteksi sebelum deploy.

**Rekomendasi:**

- Tambahkan smoke test/Playwright untuk viewport 767, 768, 1024; reduced-motion; tema; dan fallback WebGL mock.
- Tambahkan checklist visual manual untuk low-end Android, iOS Safari, dan desktop.
- Jangan melakukan refactor besar; tambahkan guard/test di sekitar implementasi yang ada.

---

### F-08 — Kebersihan Git: untracked artifacts dan commit kosong

**Tingkat risiko:** Rendah

**Bukti Git saat audit (sebelum laporan ini dibuat):**

- Branch `preview/hero-mobile-v5`, HEAD `5c2d247`, sinkron dengan ref lokal `origin/preview/hero-mobile-v5` (`+0 -0`).
- Ahead 6 commit dari `origin/master`, behind 0.
- Tidak ada perubahan tracked/staged.
- Untracked:
  - `.release-evidence/` — `home.headers`, `logo.headers`, `remote-index.html`, `remote-logo.webp`
  - `backups/` — salinan `DemonzLogo.tsx` dan `Hero.tsx`
  - `buhuw` — tampaknya output help pager `less`
  - `next.config.ts.disabled` — duplikat nonaktif; konfigurasi aktif `next.config.mjs`
- Commit `2a3cc7d` (`chore(release): verify hero preview deployment`) tidak mengubah file (commit kosong).
- `.gitignore` sudah meng-ignore `/.staging/`, tetapi tidak meng-ignore path di atas.

**Dampak:**

- Risiko tidak sengaja ter-commit saat `git add .`.
- Artefak lokal membingungkan rilis dan audit berikutnya.
- Commit kosong menambah noise history; tidak berdampak runtime.

**Rekomendasi:**

- Jangan commit artefak tersebut.
- Pindahkan bukti yang masih diperlukan ke area ignored atau hapus setelah dipastikan tidak dibutuhkan.
- `next.config.ts.disabled` tidak dimuat Next.js; verifikasi konfigurasi aktif tetap `next.config.mjs`.
- Commit kosong dapat dibiarkan atau dirapikan hanya bila history branch memang boleh ditulis ulang. Jangan force-push tanpa persetujuan.

---

## 3. Profiling dan Keterbatasan Pengujian

### Yang tersedia

Audit ini berbasis:

- pembacaan source code aktual;
- `git status`, `git log`, `git diff`;
- pemeriksaan konfigurasi `package.json`, `eslint.config.mjs`, `next.config.mjs`;
- analisis statis alur render, state, shader, dan lifecycle.

### Yang tidak dilakukan

- **Tidak ada profiling runtime** (FPS, frame time, GPU time, memory, thermal, battery) karena tidak menjalankan browser/perangkat.
- **Tidak ada pengukuran WebGL context count atau memory heap.**
- **Tidak ada build/lint/test dijalankan** karena tahap read-only dan berpotensi menulis cache/artefak.
- **Tidak ada pengujian visual atau screen reader.**
- **Tidak ada verifikasi remote terbaru via `git fetch`.**

Semua angka performa di laporan ini adalah deskripsi biaya statis, bukan hasil benchmark. Jangan mengklaim “60 FPS”, “2x lebih cepat”, atau angka lain tanpa pengukuran.

### Rencana profiling yang disarankan

1. **Android low-end real device:** Chrome Remote DevTools Performance, GPU profiling, frame time saat Hero terlihat, scroll, dan after idle.
2. **Memory/context:** DevTools Memory heap snapshots sebelum/sesudah navigasi berulang dan resize melintasi 767/768px; hitung context WebGL aktif.
3. **Thermal/battery:** sesi 5–10 menit dengan layar menyala, bandingkan tier kualitas.
4. **Matriks QA:**
   - viewport 320, 375, 390, 767, 768, 1024px;
   - portrait/landscape;
   - `prefers-reduced-motion` on/off sejak load dan saat runtime;
   - dark/light theme, toggle cepat, reload;
   - WebGL tersedia, diblokir, dan context lost;
   - mode hemat data dan memori rendah.

---

## 4. Urutan Implementasi Paling Aman

Prinsip: jangan mengubah desain/geometri/posisi/animasi desktop yang sudah ada; lakukan perubahan kecil yang dapat diuji dan di-revert.

### Tahap 0 — Baseline dan guard (tanpa perubahan perilaku)

1. Catat baseline visual desktop/mobile pada viewport kunci.
2. Tambahkan/cek test smoke untuk 767/768px, reduced-motion, tema, dan fallback WebGL.
3. Pastikan `next.config.mjs` tetap konfigurasi aktif dan artefak untracked tidak masuk commit.

### Tahap 1 — Reliability WebGL (prioritas tertinggi)

1. Tambahkan error boundary + fallback `<Image>` statis untuk kedua kanvas.
2. Tambahkan capability check WebGL dan handler `webglcontextlost`/`webglcontextrestored`.
3. Uji dengan WebGL dimatikan/diblokir dan simulasi context loss.

### Tahap 2 — Hydration-safe initialization

1. Ganti `isMobile`/`prefersReducedMotion` awal `false` dengan state `unknown` atau hook media query hydration-safe.
2. Tunda mount kanvas sampai media query diketahui; sementara itu gunakan fallback statis yang aman.
3. Pastikan hasil akhir setelah mount identik dengan perilaku sekarang dan tidak ada flicker signifikan.

### Tahap 3 — Performance mobile low-end

1. Ukur baseline FPS/frame time/memory pada perangkat low-end.
2. Tambahkan quality tier sederhana berbasis capability + `saveData` + frame-time feedback.
3. Kurangi beban mobile tanpa mengubah desktop: opsi paling aman adalah tier low memakai fallback statis atau effect yang jauh lebih ringan.
4. Jika perlu, evaluasi penggabungan dua kanvas menjadi satu scene setelah pengukuran menunjukkan masalah nyata.

### Tahap 4 — Maintainability dan polish

1. Rapikan dependency `useMemo` di `EffectMesh` tanpa mereset uniform saat tema berubah.
2. Evaluasi transisi blending tema dan selector transisi tema.
3. Putuskan nasib commit kosong dan untracked artifacts sesuai kebijakan repo.

---

## 5. Rekomendasi Minimal yang Paling Aman

Jika hanya boleh mengambil beberapa langkah awal:

1. **Fallback statis + error/context-loss handling** untuk mobile WebGL (F-01).
2. **Tunda render kanvas sampai `isMobile` dan `prefersReducedMotion` diketahui** (F-04).
3. **Tier low-end paling sederhana: fallback statis** untuk perangkat yang terdeteksi lemah atau gagal WebGL, sambil mempertahankan perilaku high-end dan desktop (F-02/F-03).
4. **Jangan ubah desktop, geometry, ukuran, posisi, atau parameter shader default** sebelum baseline dan profiling tersedia.

---

## 6. Matriks Risiko Ringkas

| Area | Fakta | Risiko | Asumsi yang perlu diuji |
|---|---|---|---|
| Fallback WebGL | Hanya cabang reduced-motion yang memakai `<Image>` | Tinggi | Kegagalan WebGL2/context loss mungkin terjadi pada perangkat nyata |
| Performa mobile | Dua Canvas + shader full-screen + dpr logo 1.5 | Tinggi | Dampak FPS/termal aktual bergantung perangkat |
| Adaptive quality | Tidak ada deteksi perangkat/frame time | Tinggi | Tier sederhana cukup menurunkan risiko tanpa merusak desain |
| Hydration-safe | State media awal `false`, diisi di effect | Sedang | Chunk cache/client nav memperbesar peluang mount sementara |
| Lifecycle GPU | Mount/unmount kondisional | Sedang | Perlu bukti heap/context; bukan bug pasti |
| Tema | Lerp warna + blending instan + selector substring | Rendah | Pop visual mungkin terlihat pada tema tertentu |
| Desktop protection | Breakpoint dan layer `md` konsisten | Rendah | Perlu regression test untuk mencegah perubahan masa depan |
| Git hygiene | 4 path untracked, 1 commit kosong | Rendah | Tidak ada dampak runtime |

---

## 7. Penutup

Tidak ada file aplikasi yang diubah selama audit. Satu-satunya perubahan yang diminta adalah pembuatan laporan ini di `AUDIT_WEBGL_MOBILE.md`. Status Git tracked tetap bersih; laporan ini akan muncul sebagai untracked file baru dan tidak boleh di-commit tanpa keputusan pemilik repo.
