"use client";

import { useState } from "react";
import { formatCompactNumber } from "@/lib/news";

interface ArticleInteractionBarProps {
  initialLikes: number;
  commentsCount: number;
  title: string;
  centered?: boolean;
}

export function ArticleInteractionBar({
  initialLikes,
  commentsCount,
  title,
  centered = false,
}: ArticleInteractionBarProps) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  const displayLikes = formatCompactNumber(initialLikes + (liked ? 1 : 0));

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // User cancelled share sheet
    }
  };

  return (
    <div
      className={`flex flex-wrap items-center border-y border-border-subtle py-3 ${
        centered ? "justify-center gap-3 sm:gap-5" : "justify-between gap-3"
      }`}
    >
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => setLiked((prev) => !prev)}
          aria-pressed={liked}
          aria-label="Sukai artikel"
          className={`inline-flex items-center gap-1.5 rounded-pill border px-3 py-1.5 text-2xs font-semibold transition-colors ${
            liked
              ? "border-detik-blue bg-detik-sky text-detik-blue dark:bg-bg-muted dark:text-detik-sky"
              : "border-border-subtle bg-bg-card text-fg-secondary hover:border-detik-blue hover:text-detik-blue"
          }`}
        >
          <span aria-hidden="true">&#128077;</span>
          <span>{displayLikes}</span>
        </button>

        <a
          href="#komentar"
          aria-label="Lihat komentar"
          className="inline-flex items-center gap-1.5 rounded-pill border border-border-subtle bg-bg-card px-3 py-1.5 text-2xs font-semibold text-fg-secondary transition-colors hover:border-detik-blue hover:text-detik-blue"
        >
          <span aria-hidden="true">&#128172;</span>
          <span>{commentsCount}</span>
        </a>

        <button
          type="button"
          onClick={handleShare}
          aria-label="Bagikan artikel"
          className="inline-flex items-center gap-1.5 rounded-pill border border-border-subtle bg-bg-card px-3 py-1.5 text-2xs font-semibold text-fg-secondary transition-colors hover:border-detik-blue hover:text-detik-blue"
        >
          <span aria-hidden="true">&#8599;</span>
          <span>{copied ? "Tersalin!" : "Bagikan"}</span>
        </button>

        <button
          type="button"
          onClick={() => setBookmarked((prev) => !prev)}
          aria-pressed={bookmarked}
          aria-label={bookmarked ? "Hapus simpanan" : "Simpan artikel"}
          className={`inline-flex items-center gap-1.5 rounded-pill border px-3 py-1.5 text-2xs font-semibold transition-colors ${
            bookmarked
              ? "border-detik-orange bg-detik-orange text-white"
              : "border-border-subtle bg-bg-card text-fg-secondary hover:border-detik-orange hover:text-detik-orange"
          }`}
        >
          <span aria-hidden="true">&#128278;</span>
          <span className="hidden sm:inline">
            {bookmarked ? "Tersimpan" : "Simpan"}
          </span>
        </button>
      </div>

      <a
        href="https://news.google.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-card border border-border-default bg-bg-card px-3 py-1.5 text-2xs font-semibold text-fg-primary transition-colors hover:border-detik-blue"
      >
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-pill bg-detik-blue text-[10px] font-bold text-white">
          G
        </span>
        <span>Add on Google</span>
      </a>
    </div>
  );
}

