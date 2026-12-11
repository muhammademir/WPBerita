import Link from "next/link";
import { HeaderControls } from "@/components/layout/HeaderControls";
import { getNavigationData } from "@/lib/news";

export function Header() {
  const { navChannels, subNavItems } = getNavigationData();

  return (
    <header className="w-full bg-bg-card">
      <HeaderControls channels={navChannels} subNavItems={subNavItems} />

      <div className="mx-auto max-w-main px-4 pt-5 pb-3 xl:px-0">
        {/* Brand Logo Row */}
        <div className="flex items-center justify-between pb-4">
          <Link
            href="/"
            aria-label="Beranda detikcom"
            className="inline-flex items-baseline gap-0.5 text-[30px] leading-none font-extrabold tracking-tight sm:text-[36px]"
          >
            <span className="text-detik-blue dark:text-detik-sky">detik</span>
            <span className="bg-gradient-to-r from-detik-blue-light via-detik-orange to-detik-red-bright bg-clip-text font-semibold text-transparent">
              com
            </span>
          </Link>
          <span className="hidden text-2xs font-medium text-fg-muted sm:inline">
            Referensi Berita Indonesia Terkini
          </span>
        </div>

        {/* Primary Channel Navbar */}
        <nav
          aria-label="Kanal Berita"
          className="bg-detik-gradient overflow-x-auto rounded-t-md [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex min-w-max items-center justify-between gap-0.5 px-2.5 py-2 text-2xs font-semibold text-white xl:gap-1 xl:px-3 xl:text-sm-ui">
            {navChannels.map((channel) => (
              <li key={channel.label}>
                <Link
                  href={channel.href}
                  className={`inline-flex items-center gap-1 rounded px-1.5 py-1 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white xl:px-2 ${
                    channel.isDropdown ? "text-detik-yellow" : "text-white"
                  }`}
                >
                  <span>{channel.label}</span>
                  {channel.isDropdown ? (
                    <span aria-hidden="true" className="text-[10px]">
                      &#9662;
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Secondary Sub-navbar */}
        <nav
          aria-label="Menu Sekunder"
          className="overflow-x-auto rounded-b-md border border-t-0 border-border-subtle bg-bg-subtle [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex min-w-max items-center gap-6 px-4 py-2 text-2xs font-semibold sm:text-sm-ui">
            {subNavItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 transition-colors hover:text-detik-blue ${
                    item.hasDot
                      ? "text-detik-green"
                      : "text-fg-primary dark:text-fg-secondary"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDot ? (
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 rounded-pill bg-detik-red-bright"
                    />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

