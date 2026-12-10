import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "detiknews - Berita Terkini, Kabar Harian Terbaru Indonesia",
  description:
    "Portal berita detiknews menghadirkan informasi terkini dan terpercaya seputar nasional, internasional, dan peristiwa terbaru di Indonesia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${montserrat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-bg-page text-fg-primary font-sans">
        {children}
      </body>
    </html>
  );
}
