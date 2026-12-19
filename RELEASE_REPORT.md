# Release Report — Hardening WebGL Mobile, Hydration, dan Tema Hero

- **Tanggal:** 19 Desember 2026
- **Rujukan audit:** `AUDIT_WEBGL_MOBILE.md`
- **Branch pengembangan:** `preview/hero-mobile-v5`
- **Commit kode terverifikasi:** `034121d` (`fix(hero): harden mobile WebGL fallback and theming`)
- **Status:** **PASS** untuk seluruh quality gate lokal, preview Cloudflare Pages, dan production `https://demonzdev.my.id` (dengan keterbatasan pengujian perangkat nyata yang dicatat di bawah).

---

## 1. Ringkasan Perubahan

| Temuan | Perubahan | File |
|---|---|---|
| F-01 fallback/error/context loss WebGL | Menambahkan `WebGLBoundary` (error boundary React), `WebGLContextGuard` (handler `webglcontextlost` dengan `preventDefault()`), serta fallback `<Image>` statis untuk logo desktop dan mobile | `src/components/canvas/WebGLGuard.tsx`, `src/components/canvas/DemonzLogo.tsx`, `src/components/sections/Hero.tsx` |
| F-02/F-03 adaptive quality mobile | Menambahkan tier `high`/`reduced`/`static` berbasis probe WebGL2 (`failIfMajorPerformanceCaveat`), `saveData`, `deviceMemory`, `hardwareConcurrency`, dan frame pacing (degradasi `high → reduced → static`). Tier `reduced` memakai DPR lebih rendah dan `powerPreference: "default"`. Desktop tetap memakai jalur kualitas tinggi/default yang sama | `src/lib/webglQuality.ts`, `src/lib/useDeviceRenderQuality.ts`, `src/components/canvas/DemonzLogo.tsx`, `src/components/sections/Hero.tsx` |
| F-04 inisialisasi hydration-safe | Mengganti state awal `false` dengan `useMediaQuery` berbasis `useSyncExternalStore` (server/hydration = `null`), sehingga cabang desktop/mobile dan canvas tidak di-mount sebelum capability diketahui. Boot readiness juga memakai external store | `src/lib/useMediaQuery.ts`, `src/lib/useDeviceRenderQuality.ts`, `src/components/sections/Hero.tsx` |
| F-05 lifecycle/context GPU | Context loss pada kedua canvas kini memicu fallback statis; listener dibersihkan saat unmount. Profiling memory/context nyata pada perangkat low-end belum dapat dilakukan di lingkungan Termux ini | `src/components/canvas/WebGLGuard.tsx`, `src/components/canvas/DemonzLogo.tsx` |
| F-06 dependency hook tema | `EffectMesh` menginisialisasi `uLight` dari state awal yang eksplisit (`initialLight`) dan mempertahankan uniform stabil; ref `light`/`onSlowFrame` memperbarui callback tanpa mereset animasi. Perubahan blending tetap mengikuti tema seperti baseline | `src/components/canvas/DemonzLogo.tsx` |
| F-07 guard regresi | Menambahkan unit test kualitas render dan guard statis untuk fallback/hydration/geometri/selector tema, serta verifier export statis | `tests/*.test.mjs`, `scripts/verify-export.mjs`, `package.json` |
| F-08 kebersihan Git | Artefak lokal (`.release-evidence/`, `backups/`, `buhuw`, `next.config.ts.disabled`) diabaikan lewat `.gitignore` tanpa dihapus. Audit report di-commit | `.gitignore`, `AUDIT_WEBGL_MOBILE.md` |
| F-09 selector transisi tema | Menambahkan selector token `border-border`, `bg-brand-purple`, dan `text-on-brand` | `src/app/globals.css` |

**Perlindungan desain desktop:** ukuran, posisi, geometri `LOGO_PLANE_HEIGHT`/`LOGO_ASPECT`, shader, dan default kualitas desktop tidak diubah. Perubahan hanya menambah fallback/guard dan tier adaptif mobile.

### Commit yang masuk ke production

`master` di-fast-forward dari `1c63f29` ke `034121d`, mencakup commit branch berikut:

- `09bd870` fix(hero): harden mobile preview motion behavior
- `7882e03` fix(shader): discard logo backdrop fragments
- `02d4a27` fix(hero): stabilize mobile logo and theme transitions
- `2a3cc7d` chore(release): verify hero preview deployment (commit kosong yang sudah ada sebelumnya; tidak ditulis ulang)
- `daedddb` fix(hero): improve mobile logo framing
- `5c2d247` feat(hero): add full-screen mobile effect field
- `034121d` fix(hero): harden mobile WebGL fallback and theming

---

## 2. Quality Gates Lokal

Semua dijalankan pada commit `034121d`:

| Gate | Hasil |
|---|---|
| `npm test` | **PASS** — 9 test, 9 pass, 0 fail (node test runner; ada warning non-failing `MODULE_TYPELESS_PACKAGE_JSON` karena Node mengimpor file `.ts` langsung) |
| `npm run lint` | **PASS** — ESLint bersih tanpa error/warning |
| `npx tsc --noEmit --incremental false` | **PASS** |
| `npm run build` | **PASS** — Next.js 16.4.6, 84/84 halaman statis berhasil dibuat |
| `npm run verify:export` | **PASS** — 736 file, 188.83 MiB, seluruh file ≤ 25 MiB |
| HTTP static server lokal (`python3 -m http.server` atas `out/`) | **PASS** — route utama `/`, `/about/`, `/work/`, `/work/thesk/`, `/creative/`, `/creative/vibe-coding/`, `/experiments/`, `/cv/`, `/contact/`, aset logo, CV PDF, `sitemap.xml`, `robots.txt` = 200; `/missing-route/` = 404 |
| `git diff --check` | **PASS** sebelum commit |

### Keterbatasan pengujian lokal

- Lingkungan Android/Termux tidak memiliki Chromium/Chrome/Firefox maupun Playwright browser terpasang, sehingga pengujian visual interaktif viewport 767/768/1024, toggle tema, reduced-motion, dan simulasi context loss di browser nyata belum dijalankan otomatis.
- Profiling GPU/memory nyata pada Android low-end dan iOS Safari belum dilakukan.
- `npx wrangler` tidak dapat berjalan di Android arm64 (`Unsupported platform: android arm64 LE`) dan tidak tersedia kredensial Cloudflare lokal; deployment dilakukan melalui integrasi Git Cloudflare Pages.

---

## 3. Preview Deployment

- **Commit:** `034121d`
- **Status Cloudflare Pages:** **success**
- **Preview URL:** https://51965cda.demonz-portfolio.pages.dev
- **Branch Preview URL:** https://preview-hero-mobile-v5.demonz-portfolio.pages.dev
- **Verifikasi:**
  - HTTP 200 untuk `/`, `/about/`, `/work/`, `/work/thesk/`, `/creative/`, `/creative/vibe-coding/`, `/cv/`, `/contact/`, `/sitemap.xml`, `/robots.txt`, `/cv/DEMONZDEV_CV_V4.pdf`; `/missing-route/` = 404.
  - Bundle preview memuat kode baru (`WebGL rendering failed`, `webglcontextlost`, `useDeviceRenderQuality`, `degradeRenderQuality`).
  - Canonical tetap `https://demonzdev.my.id/`.

---

## 4. Production Deployment

- **Commit production:** `034121d` (merge fast-forward ke `master`, lalu push ke `origin/master`)
- **Cloudflare Pages production:** **success** — build URL https://6bf1c6df.demonz-portfolio.pages.dev
- **Domain kustom:** https://demonzdev.my.id
- **GitHub Actions:**
  - `Linux Production Build & Static Export Verification` — **success**
  - `build` — **success**
  - `deploy` (GitHub Pages) — **success**
- **Verifikasi live `https://demonzdev.my.id`:**
  - HTTP 200, `server: cloudflare`, `content-type: text/html; charset=utf-8`.
  - Canonical `https://demonzdev.my.id/` dan branding `DEMONZDEV` hadir.
  - Bundle live `/_next/static/chunks/1qzloce5zi3hi.js` memuat kode baru WebGL guard/adaptive quality.
  - CSS live `/_next/static/chunks/43050fideui0t.css` memuat `hero-mobile-artifact`, `border-border`, `bg-brand-purple`, `text-on-brand`, dan `theme-transition`.
  - Route utama dan aset = 200; route tidak dikenal = 404.

### Catatan check non-blocking yang sudah ada sebelumnya

Check `Workers Builds: demonzdev-portofolio` berstatus **failure** pada `034121d`, sama seperti commit sebelumnya `1c63f29` dan `5c2d247`. Check ini bukan deployment frontend yang melayani domain kustom; situs production terverifikasi dilayani oleh deployment Cloudflare Pages yang **success** dan sudah diverifikasi live. Konfigurasi Workers tersebut perlu ditinjau terpisah.

---

## 5. Kesimpulan

Seluruh blocker audit yang dapat ditangani di kode telah diperbaiki dan diverifikasi melalui quality gate lokal, preview Cloudflare Pages, serta production `demonzdev.my.id`. Pekerjaan lanjutan yang masih disarankan: profiling FPS/memory pada perangkat Android low-end dan iOS Safari nyata, serta uji browser otomatis (Playwright) untuk viewport 767/768, reduced-motion, tema, dan simulasi `webglcontextlost`.
