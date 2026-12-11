"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
      className="fixed right-4 bottom-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-pill border border-border-subtle bg-detik-blue text-sm font-bold text-white shadow-card transition-transform hover:-translate-y-0.5 hover:bg-detik-blue-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-detik-blue lg:bottom-6 lg:left-6 lg:right-auto"
    >
      &uarr;
    </button>
  );
}

