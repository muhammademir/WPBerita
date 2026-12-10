import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    title: "Kategori",
    links: [
      { label: "News", href: "/?kanal=detikNews" },
      { label: "Finance", href: "/?kanal=detikFinance" },
      { label: "Teknologi", href: "/?kanal=detikInet" },
      { label: "Sport", href: "/?kanal=detikSport" },
      { label: "20Detik", href: "/?kanal=20Detik" },
    ],
  },
  {
    title: "Layanan",
    links: [
      { label: "Pasang Mata", href: "/#pasang-mata" },
      { label: "Adsmart", href: "/#adsmart" },
      { label: "Forum", href: "/#forum" },
      { label: "detikEvent", href: "/#event" },
    ],
  },
  {
    title: "Informasi",
    links: [
      { label: "Redaksi", href: "/#redaksi" },
      { label: "Pedoman Media Siber", href: "/#pedoman" },
      { label: "Karir", href: "/#karir" },
      { label: "Kotak Pos", href: "/#kotak-pos" },
    ],
  },
  {
    title: "Jaringan Media",
    links: [
      { label: "CNN Indonesia", href: "/#cnn" },
      { label: "CNBC Indonesia", href: "/#cnbc" },
      { label: "Haibunda", href: "/#haibunda" },
      { label: "Insertlive", href: "/#insertlive" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-10 border-t-4 border-detik-blue bg-bg-subtle text-fg-secondary">
      <div className="mx-auto max-w-main px-4 py-10 xl:px-0">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Info */}
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-flex items-baseline gap-0.5 text-[28px] leading-none font-extrabold tracking-tight"
            >
              <span className="text-detik-blue dark:text-detik-sky">detik</span>
              <span className="bg-gradient-to-r from-detik-blue-light via-detik-orange to-detik-red-bright bg-clip-text font-semibold text-transparent">
                com
              </span>
            </Link>
            <p className="mt-2 text-2xs text-fg-muted">
              part of detiknetwork
            </p>
            <p className="mt-4 text-2xs leading-relaxed text-fg-secondary">
              Connect With Us
            </p>
            <div className="mt-2 flex items-center gap-2">
              {["FB", "X", "IG", "LI", "YT"].map((network) => (
                <span
                  key={network}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-pill border border-border-default bg-bg-card text-[10px] font-bold text-fg-primary"
                >
                  {network}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-fg-muted">
              Copyright &copy; 2026 detikcom. All rights reserved.
            </p>
          </div>

          {/* Footer Link Columns */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:col-span-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm-ui font-bold text-fg-primary">
                  {column.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-2xs text-fg-secondary transition-colors hover:text-detik-blue dark:hover:text-detik-sky"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

