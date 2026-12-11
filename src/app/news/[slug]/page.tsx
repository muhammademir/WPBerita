import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ArticleInteractionBar } from "@/components/news/ArticleInteractionBar";
import { CommentSection } from "@/components/news/CommentSection";
import { NewsCard } from "@/components/news/NewsCard";
import { ReadingProgress } from "@/components/news/ReadingProgress";
import { SidebarWidgets } from "@/components/news/SidebarWidgets";
import { TableOfContents } from "@/components/news/TableOfContents";
import { AdSlot } from "@/components/ui/AdSlot";
import { BackToTop } from "@/components/ui/BackToTop";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TagList } from "@/components/ui/TagList";
import {
  getAllArticles,
  getArticleBySlug,
  getOtherArticles,
  getRelatedArticles,
} from "@/lib/news";
import type { ArticleBlock } from "@/types/news";

interface NewsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Berita Tidak Ditemukan - detiknews" };
  }

  return {
    title: `${article.title} - ${article.channel}`,
    description: article.summary,
  };
}

function renderContentBlock(block: ArticleBlock, index: number) {
  switch (block.type) {
    case "heading":
      return (
        <h2
          key={`${block.id}-${index}`}
          id={block.id}
          className="mt-7 mb-3 scroll-mt-20 font-sans text-md-ui font-bold text-fg-primary sm:text-lg-ui"
        >
          {block.text}
        </h2>
      );

    case "read_also":
      return (
        <aside
          key={`read-also-${index}`}
          aria-label="Baca Juga"
          className="my-6 rounded-card border-l-4 border-detik-blue bg-bg-subtle p-4"
        >
          <span className="block text-2xs font-bold uppercase tracking-label text-detik-orange">
            Baca Juga
          </span>
          <Link
            href={`/news/${block.slug}`}
            className="mt-1 block font-sans text-sm-ui font-bold text-detik-blue transition-colors hover:text-detik-orange dark:text-detik-sky"
          >
            {block.title}
          </Link>
        </aside>
      );

    case "quote":
      return (
        <blockquote
          key={`quote-${index}`}
          className="my-6 rounded-card border-l-4 border-detik-orange bg-bg-subtle p-4 italic text-fg-primary"
        >
          <p className="font-article text-base-article leading-relaxed">
            &ldquo;{block.text}&rdquo;
          </p>
          {block.source ? (
            <footer className="mt-2 font-sans text-2xs font-semibold not-italic text-fg-secondary">
              &mdash; {block.source}
            </footer>
          ) : null}
        </blockquote>
      );

    case "image":
      return (
        <figure key={`image-${index}`} className="my-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-card bg-bg-muted">
            <Image src={block.src} alt={block.alt} fill className="object-cover" />
          </div>
          <figcaption className="mt-2 font-sans text-2xs text-fg-muted">
            {block.caption}
          </figcaption>
        </figure>
      );

    case "video_embed":
      return (
        <div
          key={`video-${index}`}
          className="my-6 overflow-hidden rounded-card border border-border-subtle bg-night-black text-white shadow-card"
        >
          <div className="relative aspect-video w-full">
            <Image
              src={block.thumbnail}
              alt={block.title}
              fill
              className="object-cover opacity-85"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 p-4 text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-pill bg-detik-red-bright text-white shadow-card">
                &#9654;
              </span>
              <p className="mt-2 max-w-sm font-sans text-sm-ui font-bold">
                {block.title}
              </p>
              <span className="mt-1 rounded bg-black/70 px-2 py-0.5 font-sans text-[11px]">
                Durasi {block.duration}
              </span>
            </div>
          </div>
        </div>
      );

    case "paragraph":
    default:
      return (
        <p
          key={`para-${index}`}
          className="mb-5 font-article text-base-article text-fg-primary sm:text-md-article"
        >
          {block.text}
        </p>
      );
  }
}

async function NewsDetailContent({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article, 6);
  const otherArticles = getOtherArticles(article.slug, 6);

  return (
    <main className="mx-auto w-full max-w-main flex-1 px-4 pt-4 pb-8 xl:px-0">
        {/* Promobox Top Slot (Desktop) */}
        <div className="mb-5 hidden md:block">
          <AdSlot variant="promobox" label="PROMOBOX 400x250" />
        </div>

        {/* Breadcrumb */}
        <div className="mb-4">
          <Breadcrumb
            items={[
              { label: "detikcom", href: "/" },
              { label: article.channel, href: `/?kanal=${article.channel}` },
              { label: article.category },
            ]}
          />
        </div>

        {/* Main 2-Column Layout (694px + 26px gap + 334px Sidebar) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,694px)_334px] lg:gap-col-gap">
          {/* Column Left */}
          <div className="flex flex-col gap-section">
            <article>
              {/* Header Detail */}
              <header className="text-center">
                <h1 className="text-lg-ui font-bold text-detik-blue sm:text-xl-ui dark:text-detik-sky">
                  {article.title}
                </h1>
                <p className="mt-3 text-sm-ui font-semibold text-fg-secondary">
                  {article.author} -{" "}
                  <Link
                    href={`/?kanal=${article.channel}`}
                    className="text-detik-orange hover:underline"
                  >
                    {article.channel}
                  </Link>
                </p>
                <time className="mt-1 block text-2xs text-fg-muted">
                  {article.publishedAt}
                </time>

                <div className="mt-4">
                  <ArticleInteractionBar
                    initialLikes={article.likesCount}
                    commentsCount={article.commentsCount}
                    title={article.title}
                    centered
                  />
                </div>
              </header>

              {/* Featured 16:9 Photo */}
              <figure className="mt-5">
                <div className="relative aspect-video w-full overflow-hidden rounded-card bg-bg-muted">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-2xs text-fg-muted">
                  {article.imageCaption}
                </figcaption>
              </figure>

              {/* Detail Text (518px) + Skybanner (160px) */}
              <div className="mt-6 grid grid-cols-1 gap-detail-gap lg:grid-cols-[minmax(0,518px)_160px]">
                <div className="min-w-0">
                  <TableOfContents items={article.tableOfContents} />

                  <div>
                    {article.content.map((block, index) => (
                      <div key={`block-wrap-${index}`}>
                        {renderContentBlock(block, index)}
                        {index === 2 ? (
                          <div className="my-6">
                            <AdSlot variant="rectangle" />
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 font-article text-sm-ui font-bold text-fg-primary">
                    {article.editorInitials}
                  </p>
                </div>

                <div className="hidden lg:block">
                  <div className="sticky top-6">
                    <AdSlot variant="skybanner" label="SKYBANNER 160x600" />
                  </div>
                </div>
              </div>
            </article>

            {/* Bottom Interaction & Tags */}
            <div className="space-y-4">
              <ArticleInteractionBar
                initialLikes={article.likesCount}
                commentsCount={article.commentsCount}
                title={article.title}
              />
              <div>
                <h2 className="mb-2 text-2xs font-bold uppercase tracking-label text-fg-muted">
                  Topik Terkait
                </h2>
                <TagList tags={article.tags} variant="pill" />
              </div>
            </div>

            {/* Berita Terkait */}
            <section aria-label="Berita Terkait" className="space-y-4">
              <SectionHeader title="Berita Terkait" href="/?kanal=detikNews" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {relatedArticles.map((item) => (
                  <NewsCard key={item.id} article={item} variant="grid" />
                ))}
              </div>
            </section>

            {/* Berita Lainnya */}
            <section aria-label="Berita Lainnya" className="space-y-4">
              <SectionHeader title="Berita Lainnya" accent="orange" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {otherArticles.map((item) => (
                  <NewsCard key={item.id} article={item} variant="sidebar" />
                ))}
              </div>
            </section>

            {/* Komentar Pembaca */}
            <CommentSection
              initialComments={article.comments}
              totalCount={article.commentsCount}
            />
          </div>

          {/* Sidebar */}
          <SidebarWidgets
            showLivestreamSchedule
            showTagsAndProKontra={false}
          />
        </div>
      </main>
  );
}

export default function NewsDetailPage({ params }: NewsDetailPageProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <ReadingProgress />
      <Header />
      <Suspense
        fallback={
          <main className="mx-auto w-full max-w-main flex-1 px-4 py-8 text-sm-ui text-fg-muted xl:px-0">
            Memuat detail berita...
          </main>
        }
      >
        <NewsDetailContent params={params} />
      </Suspense>
      <Footer />
      <BackToTop />
    </div>
  );
}

