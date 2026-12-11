"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { StoryClip } from "@/types/news";

interface StoryCarouselProps {
  clips: StoryClip[];
}

export function StoryCarousel({ clips }: StoryCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const offset = direction === "left" ? -240 : 240;
    container.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section aria-label="Sorotan Video Pendek" className="relative">
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-2 scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {clips.map((clip) => (
          <Link
            key={clip.id}
            href={`/news/${clip.slug}`}
            className="group relative h-[184px] w-[124px] shrink-0 overflow-hidden rounded-card bg-night-black shadow-card sm:w-[132px]"
          >
            <Image
              src={clip.image}
              alt={clip.title}
              fill
              sizes="(max-width: 640px) 124px, 132px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
            />
            <span className="absolute top-2 left-2 rounded bg-detik-red px-1.5 py-0.5 text-[10px] font-bold text-white">
              {clip.channel}
            </span>
            <p className="absolute inset-x-2 bottom-2 line-clamp-3 text-[11px] leading-snug font-semibold text-white group-hover:text-detik-yellow">
              {clip.title}
            </p>
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollByAmount("left")}
        aria-label="Geser sorotan ke kiri"
        className="absolute top-1/2 left-1 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-pill border border-border-subtle bg-bg-card/95 text-fg-primary shadow-card transition-colors hover:bg-detik-blue hover:text-white md:inline-flex"
      >
        &lsaquo;
      </button>
      <button
        type="button"
        onClick={() => scrollByAmount("right")}
        aria-label="Geser sorotan ke kanan"
        className="absolute top-1/2 right-1 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-pill border border-border-subtle bg-bg-card/95 text-fg-primary shadow-card transition-colors hover:bg-detik-blue hover:text-white md:inline-flex"
      >
        &rsaquo;
      </button>
    </section>
  );
}

