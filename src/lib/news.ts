import rawDataset from "@/data/news.json";
import type { ArticleCardItem, NewsArticle, NewsDataset } from "@/types/news";

const dataset = rawDataset as NewsDataset;
const MAX_QUERY_LENGTH = 100;
const SAFE_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type RawQueryParam = string | string[] | undefined;

export function normalizeQueryParam(
  value: RawQueryParam,
  maxLength = MAX_QUERY_LENGTH,
): string | undefined {
  const raw =
    typeof value === "string"
      ? value
      : Array.isArray(value) && typeof value[0] === "string"
        ? value[0]
        : undefined;

  if (!raw) return undefined;

  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);

  return cleaned.length > 0 ? cleaned : undefined;
}

export function toSafeMediaSrc(src: string): string {
  if (typeof src === "string" && src.startsWith("/images/")) {
    return src;
  }
  return "/images/news-hero.svg";
}

export function isSafeSlug(slug: string): boolean {
  return typeof slug === "string" && SAFE_SLUG_RE.test(slug.trim());
}

export function toArticleCardItem(article: NewsArticle): ArticleCardItem {
  return {
    id: article.id,
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    channel: article.channel,
    category: article.category,
    relativeTime: article.relativeTime,
    image: article.image,
    mediaType: article.mediaType,
    duration: article.duration,
    photoCount: article.photoCount,
    popularRank: article.popularRank,
  };
}

export function getNewsDataset(): NewsDataset {
  return dataset;
}

export function getNavigationData() {
  return {
    navChannels: dataset.navChannels,
    subNavItems: dataset.subNavItems,
  };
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

export function getFeaturedStripCardItems(limit = 5): ArticleCardItem[] {
  return dataset.articles
    .filter((article) => article.isFeatured)
    .slice(0, limit)
    .map(toArticleCardItem);
}

export function getFeedCardItems(options?: {
  channel?: RawQueryParam;
  query?: RawQueryParam;
  tag?: RawQueryParam;
}): ArticleCardItem[] {
  const normalizedChannel = normalizeQueryParam(options?.channel)?.toLowerCase();
  const normalizedQuery = normalizeQueryParam(options?.query)?.toLowerCase();
  const normalizedTag = normalizeQueryParam(options?.tag)?.toLowerCase();

  return dataset.articles
    .filter((article) => {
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
    })
    .map(toArticleCardItem);
}

export function getPopularCardItems(limit = 5): ArticleCardItem[] {
  return dataset.articles
    .filter((article) => article.isPopular)
    .sort((a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99))
    .slice(0, limit)
    .map(toArticleCardItem);
}

export function getMostCommentedArticles(limit = 3) {
  return [...dataset.articles]
    .sort((a, b) => b.commentsCount - a.commentsCount)
    .slice(0, limit)
    .map((article) => ({
      id: article.id,
      slug: article.slug,
      title: article.title,
      commentsCount: article.commentsCount,
    }));
}

export function getCardItemsByMediaType(
  mediaType: NonNullable<NewsArticle["mediaType"]>,
  limit = 3,
): ArticleCardItem[] {
  return dataset.articles
    .filter((article) => article.mediaType === mediaType)
    .slice(0, limit)
    .map(toArticleCardItem);
}

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  if (typeof slug !== "string") return undefined;
  const cleanSlug = slug.trim().slice(0, 180);
  if (!SAFE_SLUG_RE.test(cleanSlug)) return undefined;
  return dataset.articles.find((article) => article.slug === cleanSlug);
}

export function getRelatedCardItems(
  article: NewsArticle,
  limit = 6,
): ArticleCardItem[] {
  const explicit = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is NewsArticle => Boolean(item));

  if (explicit.length >= limit) {
    return explicit.slice(0, limit).map(toArticleCardItem);
  }

  const explicitIds = new Set([article.id, ...explicit.map((item) => item.id)]);
  const fallback = dataset.articles.filter((item) => !explicitIds.has(item.id));
  return [...explicit, ...fallback].slice(0, limit).map(toArticleCardItem);
}

export function getOtherCardItems(
  excludeSlug: string,
  limit = 8,
): ArticleCardItem[] {
  return dataset.articles
    .filter((article) => article.slug !== excludeSlug)
    .slice(0, limit)
    .map(toArticleCardItem);
}

export function formatCompactNumber(value: number): string {
  if (value >= 1000) {
    const rounded = (value / 1000).toFixed(value % 1000 >= 100 ? 1 : 0);
    return `${rounded.replace(/\.0$/, "")}K`;
  }
  return String(value);
}
