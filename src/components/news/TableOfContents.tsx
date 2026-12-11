"use client";

import { useState } from "react";

interface TableOfContentsProps {
  items: { id: string; label: string }[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  const [isOpen, setIsOpen] = useState(true);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Daftar Isi Artikel"
      className="mb-6 rounded-card border border-border-subtle bg-bg-subtle p-4"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between text-left text-sm-ui font-bold text-fg-primary"
      >
        <span>Daftar Isi</span>
        <span aria-hidden="true" className="text-fg-secondary">
          {isOpen ? "▴" : "▾"}
        </span>
      </button>

      {isOpen ? (
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm-ui text-detik-blue dark:text-detik-sky">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="font-medium transition-colors hover:text-detik-orange hover:underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      ) : null}
    </nav>
  );
}

