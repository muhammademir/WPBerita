"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { VideoPlayer } from "@/components/news/VideoPlayer";

interface FloatingPipPlayerProps {
  title: string;
  thumbnail: string;
  href: string;
}

function subscribeDesktopViewport(callback: () => void) {
  const mediaQuery = window.matchMedia("(min-width: 1280px)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getDesktopViewportSnapshot(): boolean {
  return window.matchMedia("(min-width: 1280px)").matches;
}

function getServerViewportSnapshot(): boolean {
  return false;
}

export function FloatingPipPlayer({
  title,
  thumbnail,
  href,
}: FloatingPipPlayerProps) {
  const isDesktop = useSyncExternalStore(
    subscribeDesktopViewport,
    getDesktopViewportSnapshot,
    getServerViewportSnapshot,
  );
  const [isVisible, setIsVisible] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);

  if (!isDesktop || !isVisible) return null;

  return (
    <aside
      aria-label="Pemutar Video Mengambang"
      className="fixed right-4 bottom-4 z-40 w-[280px] overflow-hidden rounded-card border border-border-subtle bg-night-black text-white shadow-card"
    >
      <div className="flex items-center justify-between gap-2 bg-detik-blue px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded bg-detik-red-bright px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
            <span className="h-1.5 w-1.5 animate-pulse rounded-pill bg-white" aria-hidden="true" />
            Live
          </span>
          <Link href={href} className="truncate text-2xs font-semibold text-white hover:underline">
            {title}
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setIsMinimized((prev) => !prev)}
            aria-label={isMinimized ? "Perbesar pemutar video" : "Perkecil pemutar video"}
            className="rounded px-1.5 py-0.5 text-2xs text-white/80 hover:bg-white/15 hover:text-white"
          >
            {isMinimized ? "+" : "–"}
          </button>
          <button
            type="button"
            onClick={() => setIsVisible(false)}
            aria-label="Tutup pemutar video"
            className="rounded px-1.5 py-0.5 text-2xs text-white/80 hover:bg-white/15 hover:text-white"
          >
            &#10005;
          </button>
        </div>
      </div>

      {!isMinimized ? (
        <VideoPlayer title={title} thumbnail={thumbnail} isLive compact />
      ) : null}
    </aside>
  );
}
