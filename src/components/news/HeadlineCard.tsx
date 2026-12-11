import Image from "next/image";
import Link from "next/link";
import type { ArticleCardItem } from "@/types/news";

interface HeadlineCardProps {
  article: ArticleCardItem;
  relatedArticles: ArticleCardItem[];
}

export function HeadlineCard({ article, relatedArticles }: HeadlineCardProps) {
  return (
    <section aria-label="Berita Utama Headline" className="overflow-hidden rounded-card shadow-card">
      <Link href={`/news/${article.slug}`} className="group relative block aspect-[4/3] w-full overflow-hidden bg-night-black sm:aspect-[16/10]">
        <Image
          src={article.image}
          alt={article.title}
          fill
          priority
          loading="eager"
          sizes="(max-width: 1024px) 100vw, 694px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
          <h1 className="text-lg-ui font-bold text-white transition-colors group-hover:text-detik-yellow-light sm:text-xl-ui">
            {article.title}
          </h1>
          <p className="mt-2 text-2xs font-medium text-white/85">
            <span className="font-semibold text-detik-yellow">{article.channel}</span>
            {" | "}
            <time>{article.relativeTime}</time>
          </p>
        </div>
      </Link>

      {relatedArticles.length > 0 ? (
        <div className="bg-detik-gradient px-4 py-3.5 text-white sm:px-6">
          <p className="text-2xs font-semibold text-detik-yellow">
            Berita Terkait
          </p>
          <ul className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {relatedArticles.slice(0, 2).map((related) => (
              <li key={related.id}>
                <Link
                  href={`/news/${related.slug}`}
                  className="line-clamp-2 text-2xs font-semibold text-white/95 transition-colors hover:text-detik-yellow sm:text-sm-ui"
                >
                  {related.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
