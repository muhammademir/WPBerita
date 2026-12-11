"use client";

import { useState, type FormEvent } from "react";
import type { ArticleComment } from "@/types/news";

interface CommentSectionProps {
  initialComments: ArticleComment[];
  totalCount: number;
}

export function CommentSection({
  initialComments,
  totalCount,
}: CommentSectionProps) {
  const [comments, setComments] = useState<ArticleComment[]>(initialComments);
  const [sortBy, setSortBy] = useState<"terbaru" | "terpopuler">("terbaru");
  const [draft, setDraft] = useState("");
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draft.replace(/\s+/g, " ").trim().slice(0, 500);
    if (!trimmed) return;

    const newComment: ArticleComment = {
      id: `user-${Date.now()}`,
      author: "Pembaca detikcom",
      avatarInitials: "PD",
      timeAgo: "Baru saja",
      content: trimmed,
      likes: 0,
      replies: 0,
    };
    setComments((prev) => [newComment, ...prev]);
    setDraft("");
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sortedComments =
    sortBy === "terpopuler"
      ? [...comments].sort((a, b) => b.likes - a.likes)
      : comments;

  const displayTotal = totalCount + (comments.length - initialComments.length);

  return (
    <section
      id="komentar"
      aria-label="Komentar Pembaca"
      className="rounded-card border border-border-subtle bg-bg-card p-4 sm:p-6"
    >
      <h2 className="text-lg-ui font-bold text-detik-blue dark:text-detik-sky">
        Komentar ({displayTotal})
      </h2>

      <form onSubmit={handleSubmit} className="mt-4">
        <label htmlFor="comment-input" className="sr-only">
          Tulis komentar Anda
        </label>
        <textarea
          id="comment-input"
          rows={3}
          maxLength={500}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Tulis komentar Anda di sini..."
          className="w-full rounded-card border border-border-default bg-bg-subtle p-3 text-sm-ui text-fg-primary placeholder:text-fg-muted focus:border-detik-blue focus:outline-none"
        />
        <div className="mt-2 flex items-center justify-between">
          <span className="text-2xs text-fg-muted">
            Jaga kesopanan dalam berkomentar ({draft.length}/500)
          </span>
          <button
            type="submit"
            disabled={!draft.trim()}
            className="rounded-pill bg-detik-blue px-5 py-1.5 text-2xs font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Kirim
          </button>
        </div>
      </form>

      {/* Filter Tabs */}
      <div className="mt-6 flex items-center gap-2 border-b border-border-subtle pb-3">
        {(
          [
            { key: "terbaru", label: "Terbaru" },
            { key: "terpopuler", label: "Terpopuler" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setSortBy(tab.key)}
            className={`rounded-pill px-3.5 py-1 text-2xs font-semibold transition-colors ${
              sortBy === tab.key
                ? "bg-detik-blue text-white"
                : "bg-bg-subtle text-fg-secondary hover:text-detik-blue"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Comments List */}
      {sortedComments.length === 0 ? (
        <p className="py-6 text-center text-sm-ui text-fg-muted">
          Belum ada komentar. Jadilah yang pertama berkomentar!
        </p>
      ) : (
        <ul className="divide-y divide-border-subtle">
          {sortedComments.map((comment) => {
            const isLiked = Boolean(likedIds[comment.id]);
            return (
              <li key={comment.id} className="py-4">
                <div className="flex items-start gap-3">
                  <div
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill bg-detik-sky text-2xs font-bold text-detik-blue"
                  >
                    {comment.avatarInitials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm-ui font-bold text-fg-primary">
                        {comment.author}
                      </span>
                      <span className="text-2xs text-fg-muted">
                        {comment.timeAgo}
                      </span>
                    </div>
                    <p className="mt-1 text-sm-ui text-fg-secondary">
                      {comment.content}
                    </p>
                    <div className="mt-2 flex items-center gap-4 text-2xs text-fg-muted">
                      <button
                        type="button"
                        onClick={() => toggleLike(comment.id)}
                        className={`inline-flex items-center gap-1 font-medium transition-colors ${
                          isLiked ? "text-detik-blue" : "hover:text-detik-blue"
                        }`}
                      >
                        <span aria-hidden="true">&#128077;</span>
                        <span>{comment.likes + (isLiked ? 1 : 0)}</span>
                      </button>
                      <span>{comment.replies} Balasan</span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

