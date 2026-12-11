"use client";

import { useState } from "react";
import { NewsCard } from "@/components/news/NewsCard";
import type { ArticleCardItem } from "@/types/news";

interface FeedListProps {
  articles: ArticleCardItem[];
  initialCount?: number;
}

export function FeedList({ articles, initialCount = 6 }: FeedListProps) {
  const [visibleCount, setVisibleCount] = useState(initialCount);

  if (articles.length === 0) {
    return (
      <div className="rounded-card border border-border-subtle bg-bg-subtle p-6 text-center text-sm-ui text-fg-secondary">
        Tidak ada berita yang cocok dengan filter atau kata kunci Anda.
      </div>
    );
  }

  const visible = articles.slice(0, visibleCount);
  const hasMore = visibleCount < articles.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-5">
        {visible.map((article) => (
          <NewsCard key={article.id} article={article} variant="horizontal" />
        ))}
      </div>

      {hasMore ? (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 6)}
            className="rounded-pill bg-detik-blue px-6 py-2.5 text-sm-ui font-semibold text-white shadow-card transition-colors hover:bg-detik-blue-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-detik-blue"
          >
            Muat Berita Lainnya ({articles.length - visibleCount} lagi)
          </button>
        </div>
      ) : null}
    </div>
  );
}
