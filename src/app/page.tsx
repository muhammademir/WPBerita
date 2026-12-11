import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { FeedList } from "@/components/news/FeedList";
import { FloatingPipPlayer } from "@/components/news/FloatingPipPlayer";
import { HeadlineCard } from "@/components/news/HeadlineCard";
import { NewsCard } from "@/components/news/NewsCard";
import { SidebarWidgets } from "@/components/news/SidebarWidgets";
import { StoryCarousel } from "@/components/news/StoryCarousel";
import { BackToTop } from "@/components/ui/BackToTop";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  getCardItemsByMediaType,
  getFeaturedStripCardItems,
  getFeedCardItems,
  getHeadlineArticle,
  getNewsDataset,
  getRelatedCardItems,
  normalizeQueryParam,
  toArticleCardItem,
} from "@/lib/news";

interface HomePageProps {
  searchParams: Promise<{
    kanal?: string | string[];
    tag?: string | string[];
    q?: string | string[];
  }>;
}

async function IndexContent({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const kanal = normalizeQueryParam(params.kanal);
  const tag = normalizeQueryParam(params.tag);
  const query = normalizeQueryParam(params.q);
  const hasFilter = Boolean(kanal || tag || query);

  const dataset = getNewsDataset();
  const headlineFull = getHeadlineArticle();
  const headline = toArticleCardItem(headlineFull);
  const headlineRelated = getRelatedCardItems(headlineFull, 2);
  const featuredStrip = getFeaturedStripCardItems(5);
  const feedArticles = getFeedCardItems({ channel: kanal, tag, query });
  const videoArticles = getCardItemsByMediaType("video", 3);
  const photoArticles = getCardItemsByMediaType("photo", 3);
  const infographic = getCardItemsByMediaType("infographic", 1)[0];
  const detikxRaw = dataset.articles.find(
    (item) => item.channel === "detikX",
  );
  const detikxArticle = detikxRaw ? toArticleCardItem(detikxRaw) : undefined;

  return (
    <main className="mx-auto w-full max-w-main flex-1 px-4 pt-4 pb-8 xl:px-0">
      {/* Active Filter Banner */}
      {hasFilter ? (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-card border border-detik-blue/30 bg-detik-sky px-4 py-3 text-sm-ui text-detik-blue dark:bg-bg-subtle dark:text-detik-sky">
          <h1 className="font-medium">
            Menampilkan berita
            {kanal ? (
              <>
                {" "}
                kanal <strong className="font-bold">{kanal}</strong>
              </>
            ) : null}
            {tag ? (
              <>
                {" "}
                topik <strong className="font-bold">#{tag}</strong>
              </>
            ) : null}
            {query ? (
              <>
                {" "}
                pencarian <strong className="font-bold">&ldquo;{query}&rdquo;</strong>
              </>
            ) : null}{" "}
            ({feedArticles.length} artikel)
          </h1>
          <Link
            href="/"
            className="rounded-pill bg-detik-blue px-3.5 py-1 text-2xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            Reset Filter
          </Link>
        </div>
      ) : null}

      {/* Berita Utama Top Strip */}
      {!hasFilter ? (
        <section aria-label="Berita Utama" className="mb-6">
          <div className="grid grid-flow-col auto-cols-[180px] gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid-flow-row md:auto-cols-auto md:grid-cols-5 md:overflow-visible md:pb-0">
            {featuredStrip.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                variant="compact"
                eagerImage
              />
            ))}
          </div>
        </section>
      ) : null}

      {/* Main 2-Column Layout (694px + 26px gap + 334px Sidebar) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,694px)_334px] lg:gap-col-gap">
        {/* Column Left */}
        <div className="flex flex-col gap-section">
          {!hasFilter ? (
            <>
              <HeadlineCard
                article={headline}
                relatedArticles={headlineRelated}
              />
              <StoryCarousel clips={dataset.storyClips} />
            </>
          ) : null}

          {/* Newsfeed */}
          <section aria-label="Daftar Berita Terbaru" className="space-y-5">
            <SectionHeader
              title={hasFilter ? "Hasil Berita" : "Newsfeed"}
              href="/?kanal=detikNews"
              ctaLabel="Indeks Berita"
            />
            <FeedList articles={feedArticles} initialCount={6} />
          </section>

          {/* 20Detik Video Section */}
          {!hasFilter && videoArticles.length > 0 ? (
            <section aria-label="Video 20Detik" className="space-y-4">
              <SectionHeader
                title="Video 20Detik"
                href="/?kanal=20Detik"
                accent="red"
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {videoArticles.map((article) => (
                  <NewsCard key={article.id} article={article} variant="grid" />
                ))}
              </div>
            </section>
          ) : null}

          {/* Foto Section */}
          {!hasFilter && photoArticles.length > 0 ? (
            <section aria-label="Galeri Foto" className="space-y-4">
              <SectionHeader
                title="detikFoto"
                href="/?tag=Foto"
                accent="orange"
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {photoArticles.map((article) => (
                  <NewsCard key={article.id} article={article} variant="grid" />
                ))}
              </div>
            </section>
          ) : null}

          {/* Spotlight Infografis & detikX */}
          {!hasFilter && (infographic || detikxArticle) ? (
            <section
              aria-label="Sorotan Khusus"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {[infographic, detikxArticle]
                .filter((item): item is NonNullable<typeof item> => Boolean(item))
                .map((spotlight) => (
                  <Link
                    key={spotlight.id}
                    href={`/news/${spotlight.slug}`}
                    className="group overflow-hidden rounded-card border border-border-subtle bg-bg-card shadow-card transition-transform hover:-translate-y-0.5"
                  >
                    <div className="relative aspect-video w-full bg-bg-muted">
                      <Image
                        src={spotlight.image}
                        alt={spotlight.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 338px"
                        className="object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded bg-detik-blue px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                        {spotlight.category}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="line-clamp-2 text-base-ui font-bold text-fg-primary group-hover:text-detik-blue dark:group-hover:text-detik-sky">
                        {spotlight.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-2xs text-fg-secondary">
                        {spotlight.summary}
                      </p>
                    </div>
                  </Link>
                ))}
            </section>
          ) : null}
        </div>

        {/* Sidebar */}
        <SidebarWidgets showTagsAndProKontra />
      </div>

      <FloatingPipPlayer
        title={dataset.livestream.title}
        thumbnail={dataset.livestream.thumbnail}
        href={`/news/${headline.slug}`}
      />
    </main>
  );
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Suspense
        fallback={
          <main className="mx-auto w-full max-w-main flex-1 px-4 py-8 text-sm-ui text-fg-muted xl:px-0">
            Memuat berita terbaru...
          </main>
        }
      >
        <IndexContent searchParams={searchParams} />
      </Suspense>
      <Footer />
      <BackToTop />
    </div>
  );
}
