"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface FloatingPipPlayerProps {
  title: string;
  thumbnail: string;
  href: string;
}

export function FloatingPipPlayer({
  title,
  thumbnail,
  href,
}: FloatingPipPlayerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Pemutar Video Mengambang"
      className="fixed right-4 bottom-4 z-40 hidden w-[300px] overflow-hidden rounded-card border border-border-subtle bg-night-black text-white shadow-card lg:block"
    >
      <div className="flex items-center justify-between gap-2 bg-detik-blue px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded bg-detik-red-bright px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
            <span className="h-1.5 w-1.5 rounded-pill bg-white" aria-hidden="true" />
            Live
          </span>
          <Link href={href} className="truncate text-2xs font-semibold text-white hover:underline">
            {title}
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          aria-label="Tutup pemutar video"
          className="shrink-0 rounded p-1 text-white/80 hover:bg-white/15 hover:text-white"
        >
          &#10005;
        </button>
      </div>

      <div className="relative aspect-video w-full bg-black">
        <Image src={thumbnail} alt={title} fill className="object-cover opacity-90" />
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? "Jeda siaran langsung" : "Putar siaran langsung"}
          className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/40"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-pill bg-detik-red-bright/95 text-sm font-bold text-white shadow-card">
            {isPlaying ? "||" : "▶"}
          </span>
        </button>
      </div>
    </aside>
  );
}

