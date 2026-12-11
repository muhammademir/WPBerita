import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto flex w-full max-w-main flex-1 flex-col items-center justify-center px-4 py-16 text-center xl:px-0">
        <span className="rounded-pill bg-detik-sky px-3.5 py-1 text-2xs font-bold uppercase tracking-label text-detik-blue">
          404 &bull; Halaman Tidak Ditemukan
        </span>
        <h1 className="mt-4 text-xl-ui font-bold text-fg-primary">
          Maaf, berita atau halaman yang Anda cari tidak tersedia.
        </h1>
        <p className="mt-2 max-w-md text-sm-ui text-fg-secondary">
          Tautan mungkin sudah kedaluwarsa atau artikel telah dipindahkan.
          Silakan kembali ke beranda untuk membaca kabar terbaru.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center rounded-pill bg-detik-blue px-6 py-2.5 text-sm-ui font-semibold text-white shadow-card transition-colors hover:bg-detik-blue-light"
        >
          Kembali ke Beranda
        </Link>
      </main>
      <Footer />
    </div>
  );
}

