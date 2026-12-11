"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface HeaderControlsProps {
  channels: { label: string; href: string }[];
  subNavItems: { label: string; href: string }[];
}

export function HeaderControls({
  channels,
  subNavItems,
}: HeaderControlsProps) {
  const router = useRouter();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchQuery.trim().slice(0, 100);
    if (trimmed) {
      router.push(`/?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/");
    }
    setIsDrawerOpen(false);
  };

  return (
    <>
      <div className="border-b border-border-subtle bg-bg-card">
        <div className="mx-auto flex h-[46px] max-w-main items-center justify-between gap-3 px-4 xl:px-0">
          {/* Left: Menu Drawer Trigger */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-nav-drawer"
              className="flex items-center gap-2 border-r border-border-subtle pr-4 text-2xs font-semibold tracking-label text-fg-primary transition-colors hover:text-detik-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-detik-blue"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
              <span>MENU</span>
            </button>
          </div>

          {/* Center: Search Bar */}
          <form
            onSubmit={handleSearch}
            role="search"
            className="hidden flex-1 max-w-[380px] sm:block"
          >
            <div className="relative flex items-center">
              <input
                type="search"
                maxLength={100}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Cari berita..."
                aria-label="Cari berita"
                className="h-[34px] w-full rounded-pill border border-border-strong bg-bg-subtle pr-9 pl-4 text-sm-ui text-fg-primary placeholder:text-fg-muted focus:border-detik-blue focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Kirim pencarian"
                className="absolute right-2.5 flex h-6 w-6 items-center justify-center rounded-pill text-fg-secondary transition-colors hover:text-detik-blue"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>
            </div>
          </form>

          {/* Right: Actions + Dark Mode Toggle */}
          <div className="flex items-center gap-2 border-l border-border-subtle pl-3">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Buka pencarian berita"
              className="inline-flex h-8 w-8 items-center justify-center rounded-pill border border-border-default bg-bg-subtle text-fg-primary transition-colors hover:border-detik-blue hover:text-detik-blue sm:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <ThemeToggle />
            <Link
              href="/#daftar"
              className="hidden rounded-pill bg-detik-blue px-3.5 py-1 text-2xs font-semibold text-white transition-opacity hover:opacity-90 md:inline-flex"
            >
              Daftar detikID
            </Link>
            <Link
              href="/#masuk"
              className="rounded-pill border border-detik-blue px-3.5 py-1 text-2xs font-semibold text-detik-blue transition-colors hover:bg-detik-sky dark:border-detik-sky dark:text-detik-sky dark:hover:bg-bg-muted"
            >
              Masuk
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Drawer */}
      {isDrawerOpen ? (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi Kanal"
          className="fixed inset-0 z-50 flex bg-black/50"
        >
          <div className="flex h-full w-72 max-w-[85vw] flex-col overflow-y-auto bg-bg-card p-5 shadow-card">
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <span className="text-md-ui font-bold text-detik-blue dark:text-detik-sky">
                Menu detikcom
              </span>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Tutup menu"
                className="rounded-pill p-1.5 text-fg-secondary hover:bg-bg-subtle hover:text-fg-primary"
              >
                &#10005;
              </button>
            </div>

            <form onSubmit={handleSearch} role="search" className="mt-4">
              <div className="flex gap-2">
                <input
                  type="search"
                  maxLength={100}
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Cari berita..."
                  aria-label="Cari berita di menu"
                  className="h-9 flex-1 rounded-pill border border-border-strong bg-bg-subtle px-3 text-sm-ui text-fg-primary placeholder:text-fg-muted focus:border-detik-blue focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-pill bg-detik-blue px-3 text-2xs font-semibold text-white"
                >
                  Cari
                </button>
              </div>
            </form>

            <nav aria-label="Daftar Kanal" className="mt-5">
              <p className="text-2xs font-semibold uppercase tracking-label text-fg-muted">
                Kanal Utama
              </p>
              <ul className="mt-2 grid grid-cols-2 gap-1.5">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <Link
                      href={channel.href}
                      onClick={() => setIsDrawerOpen(false)}
                      className="block rounded px-2.5 py-2 text-sm-ui font-medium text-fg-primary transition-colors hover:bg-bg-subtle hover:text-detik-blue"
                    >
                      {channel.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-2xs font-semibold uppercase tracking-label text-fg-muted">
                Layanan &amp; Fitur
              </p>
              <ul className="mt-2 space-y-1">
                {subNavItems.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setIsDrawerOpen(false)}
                      className="block rounded px-2.5 py-2 text-sm-ui font-medium text-fg-secondary transition-colors hover:bg-bg-subtle hover:text-detik-blue"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <button
            type="button"
            aria-label="Tutup latar menu"
            onClick={() => setIsDrawerOpen(false)}
            className="flex-1 cursor-default"
          />
        </div>
      ) : null}
    </>
  );
}

