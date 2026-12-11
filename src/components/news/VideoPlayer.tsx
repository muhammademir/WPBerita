"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface VideoPlayerProps {
  title: string;
  thumbnail: string;
  duration?: string;
  isLive?: boolean;
  compact?: boolean;
}

function parseDurationSeconds(duration?: string): number {
  if (!duration) return 138;
  const parts = duration.split(":").map(Number);
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return parts[0] * 60 + parts[1];
  }
  return 138;
}

function formatSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function VideoPlayer({
  title,
  thumbnail,
  duration = "02:18",
  isLive = false,
  compact = false,
}: VideoPlayerProps) {
  const totalSeconds = parseDurationSeconds(duration);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 1 >= totalSeconds) {
          return isLive ? 0 : totalSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalSeconds, isLive]);

  const progressPct = totalSeconds > 0 ? (currentTime / totalSeconds) * 100 : 0;

  const seekBy = (delta: number) => {
    setCurrentTime((prev) => Math.min(totalSeconds, Math.max(0, prev + delta)));
  };

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // Fullscreen unavailable in current context
    }
  };

  return (
    <div
      ref={containerRef}
      className="group relative aspect-video w-full overflow-hidden bg-black text-white select-none"
    >
      <Image
        src={thumbnail}
        alt={title}
        fill
        loading="eager"
        sizes={compact ? "334px" : "(max-width: 640px) 100vw, 518px"}
        className={`object-cover transition-transform duration-700 ${
          isPlaying ? "scale-105 opacity-95" : "scale-100 opacity-85"
        }`}
      />

      {/* Simulated Broadcast Overlay when Playing */}
      {isPlaying ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent px-3 py-2"
        >
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-detik-red-bright px-1.5 py-0.5 text-[10px] font-bold uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-pill bg-white" />
              {isLive ? "LIVE" : "20DETIK"}
            </span>
            <span className="line-clamp-1 text-[11px] font-medium text-white/90">
              {title}
            </span>
          </div>
          <div className="flex items-end gap-0.5">
            <span className="h-2 w-0.5 animate-pulse bg-detik-yellow" />
            <span className="h-3.5 w-0.5 animate-pulse bg-detik-yellow" />
            <span className="h-2.5 w-0.5 animate-pulse bg-detik-yellow" />
          </div>
        </div>
      ) : null}

      {/* Center Play Overlay */}
      <button
        type="button"
        onClick={() => setIsPlaying((prev) => !prev)}
        aria-label={isPlaying ? `Jeda video ${title}` : `Putar video ${title}`}
        className={`absolute inset-0 flex items-center justify-center transition-opacity ${
          isPlaying
            ? "bg-transparent opacity-0 group-hover:bg-black/25 group-hover:opacity-100"
            : "bg-black/30 opacity-100 hover:bg-black/40"
        }`}
      >
        <span
          className={`inline-flex items-center justify-center rounded-pill bg-detik-red-bright/95 font-bold text-white shadow-card transition-transform group-hover:scale-105 ${
            compact ? "h-10 w-10 text-xs" : "h-12 w-12 text-sm"
          }`}
        >
          {isPlaying ? "❚❚" : "▶"}
        </span>
      </button>

      {/* Bottom Controls Bar */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-2.5 pt-4 pb-2">
        {/* Timeline Scrubber */}
        <input
          type="range"
          min={0}
          max={totalSeconds}
          value={currentTime}
          onChange={(event) => setCurrentTime(Number(event.target.value))}
          aria-label="Posisi waktu video"
          className="mb-1.5 h-1 w-full cursor-pointer accent-detik-red-bright"
          style={{
            background: `linear-gradient(to right, #ed131b ${progressPct}%, rgba(255,255,255,0.3) ${progressPct}%)`,
          }}
        />

        <div className="flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Jeda" : "Putar"}
              className="rounded px-1.5 py-0.5 font-bold hover:bg-white/20"
            >
              {isPlaying ? "❚❚" : "▶"}
            </button>
            {!compact ? (
              <>
                <button
                  type="button"
                  onClick={() => seekBy(-10)}
                  aria-label="Mundur 10 detik"
                  className="rounded px-1 py-0.5 text-[10px] hover:bg-white/20"
                >
                  -10s
                </button>
                <button
                  type="button"
                  onClick={() => seekBy(10)}
                  aria-label="Maju 10 detik"
                  className="rounded px-1 py-0.5 text-[10px] hover:bg-white/20"
                >
                  +10s
                </button>
              </>
            ) : null}
            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? "Bunyikan audio" : "Bisukan audio"}
              className="rounded px-1 py-0.5 hover:bg-white/20"
            >
              {isMuted ? "🔇" : "🔊"}
            </button>
            <span className="ml-1 font-medium text-white/90">
              {isLive
                ? `LIVE • ${formatSeconds(currentTime)}`
                : `${formatSeconds(currentTime)} / ${duration}`}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Layar penuh"
            className="rounded px-1.5 py-0.5 font-bold hover:bg-white/20"
          >
            ⛶
          </button>
        </div>
      </div>
    </div>
  );
}

