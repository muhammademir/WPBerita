import Image from "next/image";
import Link from "next/link";
import type { ArticleCardItem } from "@/types/news";

interface NewsCardProps {
  article: ArticleCardItem;
  variant?: "horizontal" | "compact" | "grid" | "numbered" | "sidebar";
  rank?: number;
  eagerImage?: boolean;
}

function MediaBadge({ article }: { article: ArticleCardItem }) {
  if (article.mediaType === "video" && article.duration) {
    return (
      <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-black/75 px-1.5 py-0.5 text-[11px] font-semibold text-white">
        <span aria-hidden="true">&#9654;</span>
        {article.duration}
      </span>
    );
  }
  if (article.mediaType === "photo" && article.photoCount) {
    return (
      <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-black/75 px-1.5 py-0.5 text-[11px] font-semibold text-white">
        <span aria-hidden="true">&#128247;</span>
        {article.photoCount} Foto
      </span>
    );
  }
  return null;
}

export function NewsCard({
  article,
  variant = "horizontal",
  rank,
  eagerImage = false,
}: NewsCardProps) {
  const href = `/news/${article.slug}`;
  const loading = eagerImage ? "eager" : "lazy";

  if (variant === "numbered") {
    return (
      <article className="group border-b border-border-subtle py-3 last:border-b-0">
        <Link href={href} className="flex items-start gap-3">
          <span className="min-w-6 text-md-ui font-bold text-fg-muted transition-colors group-hover:text-detik-orange">
            #{rank ?? article.popularRank ?? 1}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 text-sm-ui font-semibold text-fg-primary transition-colors group-hover:text-detik-blue dark:group-hover:text-detik-sky">
              {article.title}
            </h3>
            <p className="mt-1 text-2xs text-fg-muted">
              <span className="font-semibold text-detik-orange">
                {article.channel}
              </span>{" "}
              &bull; {article.relativeTime}
            </p>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="group flex flex-col">
        <Link href={href} className="block">
          <div className="relative aspect-video w-full overflow-hidden rounded-card bg-bg-muted">
            <Image
              src={article.image}
              alt={article.title}
              fill
              loading={loading}
              sizes="(max-width: 768px) 180px, 200px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <MediaBadge article={article} />
          </div>
          <h3 className="mt-2 line-clamp-3 text-2xs font-semibold text-fg-primary transition-colors group-hover:text-detik-blue dark:group-hover:text-detik-sky">
            {article.title}
          </h3>
          <p className="mt-1 text-[11px] text-fg-muted">{article.relativeTime}</p>
        </Link>
      </article>
    );
  }

  if (variant === "grid") {
    return (
      <article className="group flex flex-col">
        <Link href={href} className="block">
          <div className="relative aspect-video w-full overflow-hidden rounded-card bg-bg-muted">
            <Image
              src={article.image}
              alt={article.title}
              fill
              loading={loading}
              sizes="(max-width: 640px) 100vw, 220px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <MediaBadge article={article} />
          </div>
          <span className="mt-2 block text-2xs font-semibold text-detik-orange">
            {article.channel}
          </span>
          <h3 className="mt-1 line-clamp-2 text-sm-ui font-semibold text-fg-primary transition-colors group-hover:text-detik-blue dark:group-hover:text-detik-sky">
            {article.title}
          </h3>
          <time className="mt-1 block text-2xs text-fg-muted">
            {article.relativeTime}
          </time>
        </Link>
      </article>
    );
  }

  if (variant === "sidebar") {
    return (
      <article className="group border-b border-border-subtle py-3 last:border-b-0">
        <Link href={href} className="flex items-start gap-3">
          <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded bg-bg-muted">
            <Image
              src={article.image}
              alt={article.title}
              fill
              loading={loading}
              sizes="96px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 text-2xs font-semibold text-fg-primary transition-colors group-hover:text-detik-blue dark:group-hover:text-detik-sky">
              {article.title}
            </h3>
            <p className="mt-1 text-[11px] text-fg-muted">
              {article.relativeTime}
            </p>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group border-b border-border-subtle pb-5 last:border-b-0">
      <Link
        href={href}
        className="flex flex-row-reverse items-start justify-between gap-4 sm:flex-row sm:justify-start"
      >
        <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-card bg-bg-muted sm:h-[135px] sm:w-[220px]">
          <Image
            src={article.image}
            alt={article.title}
            fill
            loading={loading}
            sizes="(max-width: 640px) 112px, 220px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <MediaBadge article={article} />
        </div>
        <div className="min-w-0 flex-1">
          <span className="inline-block text-2xs font-semibold text-detik-orange">
            {article.channel}
          </span>
          <h3 className="mt-1 line-clamp-2 text-base-ui font-bold text-fg-primary transition-colors group-hover:text-detik-blue sm:text-md-ui dark:group-hover:text-detik-sky">
            {article.title}
          </h3>
          <p className="mt-1.5 hidden line-clamp-2 text-sm-ui text-fg-secondary sm:block">
            {article.summary}
          </p>
          <time className="mt-2 block text-2xs text-fg-muted">
            {article.relativeTime}
          </time>
        </div>
      </Link>
    </article>
  );
}
