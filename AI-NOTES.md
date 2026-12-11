# AI-NOTES.md

Catatan penggunaan AI dalam pengerjaan *Home Test: Proyek Desain detiknews*.

---

## 1. Tools AI yang Digunakan

- **Antigravity (AI Coding Assistant)** beserta integrasi **Figma MCP** untuk membaca struktur frame, variabel warna, tipografi, dan ukuran grid dari desain Figma, membantu menyusun struktur komponen Next.js/Tailwind CSS, melakukan audit keamanan, serta verifikasi build.

---

## 2. Menangani AI Slop (Momen Kode Kurang Rapi & Cara Perbaikannya)

Selama proses pengerjaan, terdapat beberapa keluaran AI yang bermasalah atau kurang rapi dan perlu diperbaiki secara langsung:

1. **Aset SVG Rusak & Teks Tumpang-Tindih di Card**:
   - *Masalah*: Aset SVG yang digenerate pertama kali mengandung karakter `&` mentah (`EKONOMI & PERBANKAN`, `TEKNOLOGI & AI`) sehingga browser gagal mem-parsing XML SVG (ikon gambar pecah). Selain itu, teks label di dalam SVG ikut muncul di belakang judul HTML pada *Headline Card*.
   - *Perbaikan*: Menghapus seluruh teks di dalam ilustrasi SVG, menggantinya dengan ilustrasi vektor editorial bersih tanpa teks, dan memvalidasi seluruh file `.svg` dengan XML parser.
2. **Error React 19 ESLint (`setState` di dalam `useEffect`) pada `ThemeToggle.tsx`**:
   - *Masalah*: Implementasi awal toggle Dark Mode memanggil `setIsDark(...)` secara sinkron di dalam `useEffect`, yang ditolak oleh aturan `react-hooks/set-state-in-effect`.
   - *Perbaikan*: Mengubah pembacaan state tema ke `useSyncExternalStore` agar sinkron dengan kelas `.dark` di `documentElement` tanpa `setState` di dalam `useEffect`.
3. **Akses `params` di Luar `<Suspense>` & Pembengkakan Payload RSC**:
   - *Masalah*: Halaman `/news/[slug]` sempat memicu runtime error di mode `cacheComponents` Next.js 16 karena mengakses `await params` di luar `<Suspense>`. Di sisi lain, `FeedList` pada halaman Index menerima objek `NewsArticle` utuh (beserta array `content` dan `comments`) sehingga ukuran payload HTML/RSC membengkak hingga ~283 KB.
   - *Perbaikan*: Memisahkan `NewsDetailContent` di dalam `<Suspense>` dan membuat tipe proyeksi ringan `ArticleCardItem` di `src/lib/news.ts` sehingga komponen daftar hanya menerima field kartu yang diperlukan (payload `/` turun menjadi ~246 KB).
4. **Penanganan Query Parameter Array (`HTTP Parameter Pollution`)**:
   - *Masalah*: `searchParams` pada `src/app/page.tsx` awalnya diasumsikan selalu bertipe `string | undefined`, padahal query berulang (`/?q=a&q=b`) menghasilkan `string[]` dan dapat menyebabkan `TypeError` saat memanggil `.trim()`.
   - *Perbaikan*: Menambahkan fungsi `normalizeQueryParam()` di `src/lib/news.ts` yang memeriksa tipe runtime, membersihkan karakter kontrol, dan membatasi panjang input.

---

## 3. Pembagian Peran (Mandiri vs Dibantu AI)

### Dikerjakan Secara Mandiri
- Menginisialisasi proyek Next.js (`create-next-app`), mengatur repositori GitHub Public, serta melakukan manajemen commit bertahap.
- Menyiapkan salinan desain Figma agar dapat diakses dan memverifikasi kesesuaian visualnya dengan brief PDF.
- Membangun komponen UI reusable, halaman Index (`src/app/page.tsx`), halaman Detail Berita (`src/app/news/[slug]/page.tsx`), dan komponen interaktif (`VideoPlayer`, `CommentSection`, `ProKontraWidget`).
- Menjalankan dan menguji aplikasi langsung di browser (`localhost:3000`) pada berbagai ukuran layar, menguji Dark Mode, memeriksa DevTools Console dan Lighthouse audit, serta mengidentifikasi masalah gambar rusak, pemutar video, scrollbar navbar, dan error runtime.
- Melakukan review kode, meninjau temuan audit keamanan, dan menyetujui perbaikan sebelum implementasi akhir.

### Dibantu oleh AI
- Membaca variabel warna, skala font, dan dimensi layout dari file Figma.
- Menyusun skema TypeScript (`src/types/news.ts`), mock data `src/data/news.json` (karena JSON dari brief tidak terlampir), serta helper query di `src/lib/news.ts`.
- Melakukan refactoring optimasi payload RSC, audit keamanan pre-launch, serta konfigurasi security headers di `next.config.ts`.

