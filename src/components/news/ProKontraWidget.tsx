"use client";

import Link from "next/link";
import { useState } from "react";
import type { ProKontraTopic } from "@/types/news";

interface ProKontraWidgetProps {
  topic: ProKontraTopic;
}

export function ProKontraWidget({ topic }: ProKontraWidgetProps) {
  const [vote, setVote] = useState<"pro" | "kontra" | null>(null);

  const total = topic.totalVotes + (vote ? 1 : 0);
  const proVotes = Math.round((topic.proPercentage / 100) * topic.totalVotes) + (vote === "pro" ? 1 : 0);
  const proPct = Math.round((proVotes / total) * 100);
  const kontraPct = 100 - proPct;

  return (
    <section className="rounded-card border border-border-subtle bg-bg-card p-4">
      <div className="flex items-center justify-between border-b border-border-subtle pb-2">
        <h2 className="border-l-4 border-detik-orange pl-2.5 text-base-ui font-bold text-detik-blue dark:text-detik-sky">
          Pro Kontra
        </h2>
        <span className="text-[11px] font-medium text-fg-muted">
          {total.toLocaleString("id-ID")} suara
        </span>
      </div>

      <p className="mt-3 text-sm-ui font-semibold text-fg-primary">
        {topic.question}
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setVote("pro")}
          aria-pressed={vote === "pro"}
          className={`rounded-card border px-3 py-2 text-2xs font-bold transition-colors ${
            vote === "pro"
              ? "border-detik-blue bg-detik-blue text-white"
              : "border-border-default bg-bg-subtle text-fg-primary hover:border-detik-blue"
          }`}
        >
          Pro ({proPct}%)
        </button>
        <button
          type="button"
          onClick={() => setVote("kontra")}
          aria-pressed={vote === "kontra"}
          className={`rounded-card border px-3 py-2 text-2xs font-bold transition-colors ${
            vote === "kontra"
              ? "border-detik-orange bg-detik-orange text-white"
              : "border-border-default bg-bg-subtle text-fg-primary hover:border-detik-orange"
          }`}
        >
          Kontra ({kontraPct}%)
        </button>
      </div>

      <div className="mt-3 flex h-2 overflow-hidden rounded-pill bg-bg-muted" aria-hidden="true">
        <div className="bg-detik-blue transition-all" style={{ width: `${proPct}%` }} />
        <div className="bg-detik-orange transition-all" style={{ width: `${kontraPct}%` }} />
      </div>

      <div className="mt-3 text-right">
        <Link
          href={`/news/${topic.slug}`}
          className="text-2xs font-semibold text-detik-blue-light hover:text-detik-orange"
        >
          Lihat Diskusi &rsaquo;
        </Link>
      </div>
    </section>
  );
}

