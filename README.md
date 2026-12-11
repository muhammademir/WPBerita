# detiknews — Home Test Frontend Developer

Implementasi antarmuka portal berita **detiknews** (halaman **Index** dan **Detail Berita**) berbasis **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS v4** dengan fokus pada tampilan **Mobile (`375px`)**, **Tablet**, dan **Desktop (`1440px`)**.

---

## Cara Menjalankan Proyek Secara Lokal

### Prasyarat
- Node.js `20+` dan `npm`

### Langkah Menjalankan
```bash
# 1. Masuk ke folder proyek
cd wpnews

# 2. Pasang dependensi
npm install

# 3. Jalankan mode development
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Verifikasi Build Produksi
```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

---

## Arsitektur & Ketentuan Teknis

- **Tech Stack**: Next.js `16.5.1` (App Router), React `19`, TypeScript, Tailwind CSS `4`.
- **Design Tokens Terpusat**: Seluruh warna, tipografi (`Montserrat` via `next/font/google` & `Helvetica` untuk body artikel), skala ukuran, *spacing*, *shadow*, dan lebar container (`1054px`, `694px`, `334px`, `518px`) didaftarkan di `@theme inline` pada `src/app/globals.css`.
- **Server Components by Default**: Seluruh halaman dan komponen presentasional berjalan sebagai Server Components; direktif `"use client"` hanya digunakan pada komponen interaktif (`HeaderControls`, `ThemeToggle`, `StoryCarousel`, `FeedList`, `ProKontraWidget`, `FloatingPipPlayer`, `VideoPlayer`, `ArticleInteractionBar`, `TableOfContents`, `CommentSection`, `ReadingProgress`, `BackToTop`).
- **Tanpa UI Kit Eksternal**: Seluruh komponen dibangun mandiri dengan Semantic HTML (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`, `<figure>`, `<time>`).

---

## Daftar Fitur & Bagian yang Sudah Selesai

### 1. Halaman Index (`/`)
- **Top Framebar & Header**: Tombol drawer `MENU`, kolom pencarian (desktop & mobile), toggle **Dark Mode**, logo `detikcom`, navbar kanal bergradient, dan sub-navbar sekunder.
- **Berita Utama Strip**: 5 kartu ringkas horizontal (*scrollable* di mobile, grid 5 kolom di desktop).
- **Headline & Story Carousel**: Kartu headline rasio responsif (`4:3` mobile / `16:10` desktop) beserta sub-box *Berita Terkait* dan carousel klip pendek dengan tombol navigasi.
- **Newsfeed Dinamis**: Daftar berita dengan filter kanal (`?kanal=`), topik/tag (`?tag=`), pencarian (`?q=`), tombol *Reset Filter*, dan tombol *Muat Berita Lainnya*.
- **Seksi Multimedia & Sorotan**: Grid **Video 20Detik**, **detikFoto**, serta sorotan **Infografis** & **detikX**.
- **Sidebar & PiP Player**: `Tag Populer`, `Berita Terpopuler`, `Komentar Terbanyak`, polling interaktif `Pro Kontra`, widget `Hoax or Not`, `Pasang Mata`, `Suara Pembaca`, dan *Floating PiP Video Player* pada layar lebar (`xl`).

### 2. Halaman Detail Berita (`/news/[slug]`)
- **Header Detail & Interaction Bar**: Breadcrumb, judul artikel, metadata penulis & kanal, tombol Like, Komentar, Share / Salin Link, Bookmark, serta badge `Add on Google`.
- **Konten Artikel & Skybanner**: Foto utama `16:9` + caption, layout 2 kolom (`518px` teks artikel + `160px` *Skybanner* sticky di desktop), *Daftar Isi* collapsible, sisipan `Baca Juga`, kutipan, embed video interaktif (`VideoPlayer`), dan kredit editor.
- **Seksi Bawah & Sidebar**: Interaction bar bawah, daftar tag, grid `Berita Terkait`, `Berita Lainnya`, `Komentar Pembaca` (tambah komentar, sortir `Terbaru`/`Terpopuler`, like komentar), serta panel *Livestream & Segmen Berikutnya* di sidebar.

### 3. Poin Tambahan, Performa, & Keamanan
- **Dark Mode**: Berbasis CSS custom properties + `localStorage` tanpa *hydration mismatch* (`useSyncExternalStore`).
- **Micro-interactions**: *Reading Progress Bar*, tombol *Back to Top*, hover/focus state, dan halaman `404` ter-branding (`src/app/not-found.tsx`).
- **Optimasi Payload & Security Hardening**: Proyeksi data ringkas (`ArticleCardItem`) agar list view tidak membawa isi artikel/komentar ke payload klien, normalisasi `searchParams` terhadap parameter array berulang (anti-HPP crash), allowlist slug/media path, serta konfigurasi security headers (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CORP`) di `next.config.ts`.

---

## Kendala yang Dihadapi

1. **Sampel Data JSON Tidak Terlampir pada Paket Brief**:
   Tautan Google Drive yang disertakan pada brief hanya mengarah ke satu file PDF tunggal (bukan folder), dan tidak terdapat lampiran atau tautan file `.json` di dalam PDF maupun file Figma. Sebagai solusi, dibuat *mock data* berformat JSON di `src/data/news.json` yang strukturnya mengikuti seluruh elemen pada desain Figma, disertai layer helper di `src/lib/news.ts` agar mudah disesuaikan bila JSON resmi tersedia.
2. **Akses File Referensi Figma**:
   Tautan Figma awal memerlukan izin akses akun sehingga dilakukan duplikasi ke *drafts* untuk membaca variabel warna, tipografi, dan ukuran grid secara akurat.

---

## Rencana Peningkatan ke Depannya

- Menghubungkan layer data ke CMS / REST API berita secara real-time serta menyediakan API route dengan persistensi database, rate limiting, dan autentikasi untuk fitur komentar, bookmark, serta voting.
- Mengganti ilustrasi SVG lokal dengan aset foto berita beresolusi optimal serta stream video HLS/MP4 asli.
- Menambahkan pengujian otomatis (Playwright E2E untuk viewport `375px`, `768px`, `1440px` serta unit test helper).
- Menerapkan *per-request nonce CSP* melalui `src/proxy.ts` bila seluruh rute dijalankan secara dinamis.
