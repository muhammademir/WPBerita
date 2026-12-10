import rawDataset from "@/data/news.json";
import type { NewsArticle, NewsDataset } from "@/types/news";

const dataset = rawDataset as NewsDataset;

export function getNewsDataset(): NewsDataset {
  return dataset;
}

export function getAllArticles(): NewsArticle[] {
  return dataset.articles;
}

export function getHeadlineArticle(): NewsArticle {
  return (
    dataset.articles.find((article) => article.isHeadline) ??
    dataset.articles[0]
  );
}

export function getFeaturedStripArticles(limit = 5): NewsArticle[] {
  const featured = dataset.articles.filter((article) => article.isFeatured);
  return featured.slice(0, limit);
}

export function getFeedArticles(options?: {
  channel?: string;
  query?: string;
  tag?: string;
}): NewsArticle[] {
  const normalizedChannel = options?.channel?.trim().toLowerCase();
  const normalizedQuery = options?.query?.trim().toLowerCase();
  const normalizedTag = options?.tag?.trim().toLowerCase();

  return dataset.articles.filter((article) => {
    if (
      normalizedChannel &&
      normalizedChannel !== "all" &&
      normalizedChannel !== "daerah" &&
      article.channel.toLowerCase() !== normalizedChannel
    ) {
      return false;
    }

    if (normalizedTag) {
      const hasTag = article.tags.some(
        (tag) => tag.toLowerCase() === normalizedTag,
      );
      if (!hasTag) return false;
    }

    if (normalizedQuery) {
      const haystack =
        `${article.title} ${article.summary} ${article.channel} ${article.tags.join(" ")}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    }

    return true;
  });
}

export function getPopularArticles(limit = 5): NewsArticle[] {
  return dataset.articles
    .filter((article) => article.isPopular)
    .sort((a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99))
    .slice(0, limit);
}

export function getMostCommentedArticles(limit = 3): NewsArticle[] {
  return [...dataset.articles]
    .sort((a, b) => b.commentsCount - a.commentsCount)
    .slice(0, limit);
}

export function getArticlesByMediaType(
  mediaType: NonNullable<NewsArticle["mediaType"]>,
  limit = 3,
): NewsArticle[] {
  return dataset.articles
    .filter((article) => article.mediaType === mediaType)
    .slice(0, limit);
}

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return dataset.articles.find((article) => article.slug === slug);
}

export function getRelatedArticles(
  article: NewsArticle,
  limit = 6,
): NewsArticle[] {
  const explicit = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is NewsArticle => Boolean(item));

  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const explicitIds = new Set([article.id, ...explicit.map((item) => item.id)]);
  const fallback = dataset.articles.filter((item) => !explicitIds.has(item.id));
  return [...explicit, ...fallback].slice(0, limit);
}

export function getOtherArticles(excludeSlug: string, limit = 8): NewsArticle[] {
  return dataset.articles
    .filter((article) => article.slug !== excludeSlug)
    .slice(0, limit);
}

export function formatCompactNumber(value: number): string {
  if (value >= 1000) {
    const rounded = (value / 1000).toFixed(value % 1000 >= 100 ? 1 : 0);
    return `${rounded.replace(/\.0$/, "")}K`;
  }
  return String(value);
}

