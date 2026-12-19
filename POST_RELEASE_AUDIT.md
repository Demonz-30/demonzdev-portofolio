# Post-Release Audit — DEMONZDEV

- **Tanggal audit:** 19 Desember 2026
- **Repo:** `/data/data/com.termux/files/home/demonzdev-portofolio`
- **Baseline production yang diaudit:** `03b58cd` (`docs: record WebGL mobile hardening release verification`), kode aplikasi `034121d`
- **Branch kerja:** `preview/hero-mobile-v5`
- **Commit perbaikan audit:** `e0d4e28` (`fix(audit): harden fallbacks, asset caching, and dependency audit`)
- **Status:** Blocker kode/konfigurasi yang ditemukan sudah diperbaiki dan diverifikasi di lokal serta preview Cloudflare Pages. **Production tidak diubah** dan menunggu persetujuan eksplisit.

---

## 1. Ringkasan Eksekutif

Audit dimulai secara read-only terhadap repo dan production `https://demonzdev.my.id`. Baseline production terverifikasi hidup, memiliki canonical yang benar, header keamanan/CSP, redirect 301, aset utama 200, dan route tidak dikenal 404. Setelah audit, lima temuan yang dapat diperbaiki di kode/konfigurasi ditangani secara inkremental dalam commit `e0d4e28`, diuji, lalu diverifikasi pada preview Cloudflare Pages.

| ID | Temuan | Tingkat | Bukti | Status |
|---|---|---|---|---|
| B-01 | Cursor native disembunyikan CSS sementara `CustomCursor` tidak selalu aktif (viewport desktop sempit <768px, JS gagal/belum hydrate, atau reduced-motion) | Tinggi (usability/aksesibilitas) | Media query `cursor: none` di `globals.css`; `CustomCursor` hanya mount jika `!isMobile` | **Diperbaiki** di `e0d4e28` |
| B-02 | Preloader SSR menutupi seluruh halaman tanpa fallback `<noscript>`; situs kosong jika JavaScript dinonaktifkan | Tinggi (reliability/SEO/no-JS) | Markup `.demonz-preloader` fixed `z-[100]` ada di HTML SSR production | **Diperbaiki** di `e0d4e28` |
| B-03 | Video background tetap diputar untuk `prefers-reduced-motion: reduce` setelah event boot, karena `onPlay` dipanggil ulang oleh `boot-warmup`/`boot-reveal`; atribut `autoPlay` juga aktif sejak HTML awal | Sedang (aksesibilitas) | `HomepageVideoBackground.tsx`: `onPlay` tanpa cek reduced-motion + `autoPlay` di `<video>` | **Diperbaiki** di `e0d4e28` |
| B-04 | `/assets/*` (nama file tidak ber-hash) di-cache `max-age=31536000, immutable`; perubahan aset di path sama berisiko stale hingga 1 tahun | Sedang (reliability/cache) | Header live production untuk logo dan video: `public, max-age=31536000, immutable` | **Diperbaiki** di `e0d4e28` |
| B-05 | `npm audit` melaporkan 10 kerentanan (7 moderate, 3 high) pada dev tooling yang tidak dipakai (`@opennextjs/cloudflare`, `wrangler`, transitive) | Tinggi untuk supply chain dev/CI; tidak masuk runtime `out/` | `npm audit` baseline | **Diperbaiki** di `e0d4e28` → 0 vulnerabilities |

**Tidak diklaim selesai:** pengujian browser nyata (viewport 767/768/1024, toggle tema, reduced-motion interaktif, simulasi `webglcontextlost`), profiling GPU/FPS/memory perangkat Android low-end/iOS Safari, dan check eksternal `Workers Builds` yang sudah gagal sebelum audit ini. Detail ada di Bagian 7 dan 8.

---

## 2. Verifikasi Baseline Production (Read-Only)

Diverifikasi langsung pada `https://demonzdev.my.id` sebelum perubahan:

| Pemeriksaan | Hasil |
|---|---|
| Repo awal | Branch `preview/hero-mobile-v5`, HEAD `03b58cd`, working tree bersih, sinkron dengan `origin/preview/hero-mobile-v5`; `master` juga di `03b58cd` |
| HTTP homepage | 200, `server: cloudflare`, `content-type: text/html; charset=utf-8` |
| Canonical & metadata | Canonical `https://demonzdev.my.id/`; OG/Twitter image absolut benar; title/description/branding hadir |
| Header keamanan | CSP, HSTS (`max-age=31536000; includeSubDomains; preload`), `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` hadir |
| Route utama | `/`, `/about/`, `/work/`, `/work/finora/`, `/work/hyperassist/`, `/work/demonz-coffee/`, `/work/creative-multimedia/`, `/creative/`, `/creative/photography/`, `/creative/videography/`, `/creative/graphic-design/`, `/creative/vibe-coding/`, `/experiments/`, `/contact/`, `/cv/`, `/cv/DEMONZDEV_CV_V4.pdf`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` = 200 |
| Route tidak dikenal | `/missing-route/` = 404 |
| Redirect peninggalan | `/creative/creative-code` dan `/creative/creative-code/` → 301 `/creative/vibe-coding`; `/creative/creative-code/foo/` → 301 `/experiments` |
| Cache aset (temuan B-04) | Logo dan video `/assets/*` = `public, max-age=31536000, immutable` (live) |
| Check GitHub untuk `03b58cd` | Cloudflare Pages **success**, `build` **success**, `deploy` **success**, Linux CI **success**, `Workers Builds: demonzdev-portofolio` **failure** (sudah gagal sejak commit sebelumnya) |

Baseline production tidak diubah selama audit ini. Tidak ada push ke `master`, merge, atau deploy production.

---

## 3. Temuan yang Diperbaiki

### B-01 — Cursor native bergantung pada mount `CustomCursor`

**Bukti:** `src/app/globals.css` sebelumnya menyembunyikan cursor secara global pada media query `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`. Sebaliknya, `CustomCursor` hanya aktif jika `window.innerWidth >= 768`, bukan touch/coarse pointer, dan tidak reduced-motion. Pada jendela desktop dengan lebar <768px, CSS menyembunyikan cursor tetapi komponen tidak dirender; kondisi yang sama terjadi sebelum hidrasi atau jika JavaScript gagal.

**Perbaikan:** `CustomCursor` kini menambahkan kelas `custom-cursor-enabled` pada `<html>` hanya saat komponen benar-benar aktif, memperbarui status pada perubahan resize/media query, dan selalu membersihkan kelas saat unmount. CSS hanya menyembunyikan cursor pada selector di bawah `html.custom-cursor-enabled`.

**Verifikasi:** unit/guard test baru, lint/typecheck/build lolos, dan CSS preview memuat selector `html.custom-cursor-enabled ... {cursor:none}`. Perilaku interaktif pointer tetap membutuhkan uji browser nyata (lihat keterbatasan).

### B-02 — Preloader SSR tanpa fallback tanpa-JavaScript

**Bukti:** HTML SSR production memuat `<div class="... fixed inset-0 z-[100] ... demonz-preloader">` dan tidak memiliki `<noscript>`. Tanpa JavaScript, overlay tidak pernah di-dismiss dan menutupi seluruh halaman.

**Perbaikan:** Menambahkan `<noscript><style>.demonz-preloader{display:none!important}</style></noscript>` di `<head>` root layout. Ini hanya memengaruhi pengguna tanpa JavaScript; perilaku pengguna dengan JavaScript tidak berubah.

**Verifikasi:** marker `<noscript>` hadir di HTML hasil build lokal dan preview; guard test serta verifier export memeriksa marker tersebut.

### B-03 — Video background melanggar reduced-motion setelah event boot

**Bukti:** `HomepageVideoBackground.tsx` mendaftarkan `onPlay` pada `demonz:boot-warmup`/`demonz:boot-reveal`; `onPlay` langsung memanggil `video.play()` tanpa memeriksa preferensi reduced-motion. Cabang `matchMedia` hanya mem-pause video saat mount/perubahan media, sehingga event boot berikutnya memutar ulang video. `<video autoPlay>` juga memungkinkan pemutaran sebelum hidrasi.

**Perbaikan:** `onPlay` menolak pemutaran jika `prefers-reduced-motion: reduce`; atribut `autoPlay` dihapus dan pemutaran dimulai terkontrol dari handler media query `no-preference`/event boot. Cabang `reduce` tetap mem-pause dan mereset `currentTime`.

**Verifikasi:** guard test baru, build lokal, dan HTML preview tidak lagi memiliki atribut `autoplay` pada elemen video. Uji pemutaran aktual di browser tetap terbatas oleh lingkungan.

### B-04 — Aset non-fingerprint di-cache immutable

**Bukti:** `public/_headers` memberi `/assets/*` header `Cache-Control: public, max-age=31536000, immutable`, dan header tersebut terverifikasi live pada production. Nama file seperti `demonz-logo-purple-transparent.webp` dan `demonz-bg.webm` tidak mengandung hash konten, sehingga pembaruan di masa depan pada path sama dapat tertahan di cache browser hingga satu tahun.

**Perbaikan:** `/assets/*` diubah menjadi `public, max-age=86400, stale-while-revalidate=604800`. `/_next/static/*` yang memang ber-hash tetap `max-age=31536000, immutable`.

**Verifikasi:** header live preview untuk logo dan video sudah mengembalikan kebijakan baru; CSS build `/_next/static/...` tetap immutable. Guard test dan `verify:export` mencegah `/assets/*` kembali immutable.

### B-05 — Kerentanan dependency dev/CI

**Bukti:** `npm audit` baseline: 10 kerentanan (7 moderate, 3 high, 0 critical). Sumber utama adalah `@opennextjs/cloudflare` dan `wrangler` beserta transitive dependency (`ws`, `terser`, `glob`, `minimatch`, `semver`, `miniflare`). Tidak ada file konfigurasi/import OpenNext maupun Wrangler di repo; deployment production berjalan lewat static export `out/` di Cloudflare Pages.

**Perbaikan:** Menghapus devDependency yang tidak terpakai `@opennextjs/cloudflare` dan `wrangler`, lalu menjalankan `npm audit fix` untuk transitive `minimatch`/`semver`. Backup `package.json`, `package-lock.json`, dan `_headers` sebelum perubahan disimpan di `backups/post-release-audit-20261219/` (diabaikan Git).

**Verifikasi:** `npm audit` → **0 vulnerabilities**; `npm ls --depth=0` valid; build dan verifier lolos. Tidak ada dependency runtime aplikasi yang dihapus.

---

## 4. Perubahan File pada `e0d4e28`

| File | Perubahan |
|---|---|
| `src/app/globals.css` | Cursor native hanya disembunyikan saat `html.custom-cursor-enabled` |
| `src/components/ui/CustomCursor.tsx` | Mengelola kelas `custom-cursor-enabled` dengan listener resize/reduced-motion/fine-pointer |
| `src/app/layout.tsx` | Fallback `<noscript>` untuk menyembunyikan `.demonz-preloader` |
| `src/components/sections/HomepageVideoBackground.tsx` | Guard reduced-motion pada `onPlay`, hapus `autoPlay`, mulai terkontrol |
| `public/_headers` | Cache `/assets/*` menjadi revalidasi harian + SWR; immutable hanya untuk `/_next/static/*` |
| `package.json`, `package-lock.json` | Hapus `@opennextjs/cloudflare` dan `wrangler`; perbarui lock transitive |
| `tests/release-guards.test.mjs` | Tambah guard test untuk cursor, noscript, video, dan cache header |
| `scripts/verify-export.mjs` | Verifikasi `_headers`, `_redirects`, manifest/robots/sitemap, `<noscript>`, dan kebijakan cache aset |

Tidak ada perubahan pada desain desktop, geometri logo, shader, ukuran viewport, atau perilaku animasi utama.

---

## 5. Quality Gates Lokal (setelah perbaikan)

Dijalankan pada commit `e0d4e28`:

| Gate | Hasil |
|---|---|
| `npm test` | **PASS** — 12 test, 12 pass, 0 fail |
| `npm run lint` | **PASS** — ESLint bersih |
| `npx tsc --noEmit --incremental false` | **PASS** |
| `npm run build` | **PASS** — Next.js 16.4.6, 84/84 halaman statis |
| `npm run verify:export` | **PASS** — 736 file, 188.87 MiB, semua file ≤ 25 MiB; marker header/redirect/metadata/noscript terverifikasi |
| `npm audit` | **PASS** — 0 vulnerabilities |
| `git diff --check` | **PASS** |
| HTTP server statis lokal atas `out/` | **PASS** — route utama/aset/metadata = 200, `/missing-route/` = 404 |
| Pemeriksaan output `out/` | Marker `<noscript>`, CSS `custom-cursor-enabled`, header aset baru, dan video tanpa `autoplay` terkonfirmasi |

---

## 6. Verifikasi Preview Cloudflare Pages

Commit `e0d4e28` di-push hanya ke branch `preview/hero-mobile-v5`. GitHub check untuk commit tersebut:

- **Cloudflare Pages:** `completed` / **success**
- **Workers Builds: demonzdev-portofolio:** `completed` / **failure** (check eksternal yang sudah gagal sebelum audit; bukan deployment Pages yang melayani situs)
- **Preview URL (commit `e0d4e28`):** https://8f477c63.demonz-portfolio.pages.dev
- **Branch preview URL:** https://preview-hero-mobile-v5.demonz-portfolio.pages.dev

Verifikasi langsung preview:

| Pemeriksaan | Hasil |
|---|---|
| Homepage & marker `<noscript>` | 200; `<noscript><style>.demonz-preloader{display:none!important}</style></noscript>` hadir |
| Video HTML preview | Tidak ada atribut `autoplay` |
| CSS preview `/_next/static/chunks/1tsnau275zm--.css` | Memuat `custom-cursor-enabled` dan `hero-mobile-artifact` |
| Header aset `/assets/*` | `public, max-age=86400, stale-while-revalidate=604800` |
| Header CSS ber-hash | `public, max-age=31536000, immutable` |
| Route utama preview | `/`, `/about/`, `/work/`, `/work/kitchen-ledger/`, `/work/signallens/`, `/work/xemon-voice-command/`, `/creative/`, `/creative/photography/`, `/creative/videography/`, `/creative/vibe-coding/`, `/experiments/`, `/cv/`, `/contact/`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` = 200 |
| Route tidak dikenal preview | `/missing-route/` = 404 |
| Redirect preview | Ketiga pola `/creative/creative-code*` = 301 ke tujuan yang benar |
| Canonical preview | Tetap `https://demonzdev.my.id/` |
| Header keamanan preview | CSP dan header keamanan lain hadir |

---

## 7. Temuan Non-Blocking / Rekomendasi Lanjutan

| ID | Temuan | Dampak | Rekomendasi |
|---|---|---|---|
| A-01 | Tidak ada browser/Playwright terpasang di Termux; uji visual viewport 767/768/1024, toggle tema, reduced-motion interaktif, context loss WebGL belum dijalankan di browser nyata | Verifikasi visual/fungsional hanya statis + preview HTML/CSS/headers | Jalankan Playwright/Chromium di mesin dengan browser atau perangkat nyata |
| A-02 | Profiling GPU/FPS/memory Android low-end dan iOS Safari belum tersedia | Efektivitas tier kualitas adaptif belum terukur di perangkat nyata | Profiling lapangan pada perangkat target |
| A-03 | Mobile menu belum memiliki focus trap/inert background; Escape sudah menutup menu dan link tersembunyi `tabIndex=-1` | Pengguna keyboard/screen reader dapat keluar fokus ke konten di belakang overlay | Tambahkan focus trap, restore focus, dan uji aksesibilitas browser |
| A-04 | Preloader tetap bergantung pada bundle JS jika JavaScript aktif tetapi bundle gagal dimuat | Overlay bisa bertahan bila bundle gagal total | Pertimbangkan failsafe CSS/lifecycle tambahan di masa depan |
| A-05 | `DemonzLogo.tsx` melakukan monkey-patch global `console.warn` dan percobaan assignment `THREE.Clock` | Technical debt; berpotensi memengaruhi warning lain | Tinjau ulang saat upgrade Three/R3F |
| A-06 | `X-XSS-Protection` sudah deprecated; CSP masih membutuhkan `'unsafe-inline'` untuk script hydration/inline theme | Risiko rendah, kompatibilitas Next static export | Evaluasi CSP berbasis hash/nonce bila arsitektur memungkinkan |
| A-07 | `Workers Builds: demonzdev-portofolio` gagal pada `03b58cd` maupun `e0d4e28` | Check eksternal merah, tidak melayani domain production | Tinjau konfigurasi Workers terpisah dari repo frontend |
| A-08 | README masih menyebut beberapa route lama (mis. `/work/gizvana`, `/work/jadwalku` yang 404 di production) dan versi tooling lama | Dokumentasi tidak selaras dengan implementasi | Sinkronkan README pada perubahan dokumentasi berikutnya |
| A-09 | `src/app/error.tsx` tersedia, tetapi tidak ada `global-error.tsx` | Error root layout belum punya fallback khusus | Tambahkan bila dibutuhkan operasional |
| A-10 | SSR Hero tidak merender gambar logo statis sebelum hidrasi; tanpa JS teks tetap terbaca setelah preloader disembunyikan | Logo tidak tampil pada no-JS; LCP bergantung hidrasi | Pertimbangkan progressive enhancement logo statis bila prioritas |

---

## 8. Keterbatasan Pengujian

- Lingkungan Android/Termux tidak memiliki Chromium/Chrome/Firefox maupun Playwright browser; pengujian visual interaktif nyata belum dapat dilakukan.
- Profiling FPS/memory/termal pada perangkat mobile fisik belum dapat dilakukan.
- `wrangler`/Cloudflare CLI lokal tidak tersedia di arm64; deployment diverifikasi melalui integrasi Git Cloudflare Pages dan pengecekan HTTP langsung.
- Verifikasi preview dijalankan terhadap deployment dari branch Git; kredensial Cloudflare lokal tidak tersedia untuk deployment manual.
- Temuan berbasis pembacaan kode, output build, header HTTP, dan API check GitHub; asumsi performa tidak dinyatakan sebagai hasil pengukuran.

---

## 9. Status Production & Keputusan

- **Production `https://demonzdev.my.id`: tidak diubah** pada siklus audit ini; tetap melayani baseline `03b58cd` / kode `034121d`.
- **`master`: tidak disentuh**; hanya branch `preview/hero-mobile-v5` yang di-update dan di-push.
- **Preview terverifikasi:** ya, untuk commit `e0d4e28` pada `https://8f477c63.demonz-portfolio.pages.dev` dan alias branch `https://preview-hero-mobile-v5.demonz-portfolio.pages.dev`.
- **Rollback:** perubahan ada dalam satu commit `e0d4e28` di branch preview; backup file konfigurasi tersedia di `backups/post-release-audit-20261219/` yang diabaikan Git.
- **Menunggu persetujuan eksplisit** sebelum merge/push ke `master` dan deploy production.
