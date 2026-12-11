import Image from "next/image";
import Link from "next/link";
import { NewsCard } from "@/components/news/NewsCard";
import { ProKontraWidget } from "@/components/news/ProKontraWidget";
import { AdSlot } from "@/components/ui/AdSlot";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TagList } from "@/components/ui/TagList";
import {
  getMostCommentedArticles,
  getNewsDataset,
  getPopularArticles,
} from "@/lib/news";

interface SidebarWidgetsProps {
  showLivestreamSchedule?: boolean;
  showTagsAndProKontra?: boolean;
}

export function SidebarWidgets({
  showLivestreamSchedule = false,
  showTagsAndProKontra = true,
}: SidebarWidgetsProps) {
  const dataset = getNewsDataset();
  const popular = getPopularArticles(5);
  const mostCommented = getMostCommentedArticles(3);

  return (
    <aside aria-label="Sidebar Berita" className="flex flex-col gap-sidebar-gap">
      {showLivestreamSchedule ? (
        <section className="overflow-hidden rounded-card border border-border-subtle bg-night-black text-white shadow-card">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded bg-detik-red-bright px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                <span className="h-1.5 w-1.5 rounded-pill bg-white" aria-hidden="true" />
                {dataset.livestream.label}
              </span>
              <span className="text-2xs font-semibold text-white/90">
                20Detik Streaming
              </span>
            </div>
            <span aria-hidden="true" className="text-white/70">&rsaquo;</span>
          </div>

          <div className="relative aspect-video w-full bg-black">
            <Image
              src={dataset.livestream.thumbnail}
              alt={dataset.livestream.title}
              fill
              loading="eager"
              className="object-cover"
            />
          </div>

          <div className="p-4">
            <p className="text-[11px] font-bold uppercase tracking-label text-detik-yellow">
              Segmen Berikutnya
            </p>
            <ul className="mt-3 max-h-48 space-y-2.5 overflow-y-auto pr-1">
              {dataset.livestream.schedules.map((item) => (
                <li
                  key={item.id}
                  className={`rounded border-l-2 p-2.5 text-2xs ${
                    item.isActive
                      ? "border-detik-red-bright bg-white/10"
                      : "border-white/20 bg-white/5"
                  }`}
                >
                  <span className="block font-bold text-detik-yellow">
                    {item.time}
                  </span>
                  <span className="mt-0.5 block text-white/90">
                    {item.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {showTagsAndProKontra ? (
        <section id="tag-populer" className="rounded-card border border-border-subtle bg-bg-card p-4">
          <SectionHeader title="Tag Populer" />
          <div className="mt-3">
            <TagList tags={dataset.popularTags} variant="hash" />
          </div>
        </section>
      ) : null}

      <section id="terpopuler" className="rounded-card border border-border-subtle bg-bg-card p-4">
        <SectionHeader title="Berita Terpopuler" href="/?kanal=detikNews" />
        <div className="mt-1">
          {popular.map((article, idx) => (
            <NewsCard
              key={article.id}
              article={article}
              variant="numbered"
              rank={idx + 1}
            />
          ))}
        </div>
      </section>

      <AdSlot variant="rectangle" />

      <section className="rounded-card border border-border-subtle bg-bg-card p-4">
        <SectionHeader title="Komentar Terbanyak" accent="orange" />
        <ul className="mt-2 divide-y divide-border-subtle">
          {mostCommented.map((article) => (
            <li key={article.id} className="py-3 first:pt-2 last:pb-0">
              <Link
                href={`/news/${article.slug}#komentar`}
                className="group flex items-start gap-3"
              >
                <span className="inline-flex min-w-12 shrink-0 flex-col items-center rounded bg-bg-subtle px-2 py-1 text-center">
                  <span className="text-sm-ui font-bold text-detik-orange">
                    {article.commentsCount}
                  </span>
                  <span className="text-[10px] text-fg-muted">Komentar</span>
                </span>
                <span className="line-clamp-2 text-2xs font-semibold text-fg-primary transition-colors group-hover:text-detik-blue dark:group-hover:text-detik-sky">
                  {article.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {showTagsAndProKontra ? (
        <ProKontraWidget topic={dataset.proKontra} />
      ) : null}

      {dataset.sidebarWidgets.map((widget) => (
        <section
          key={widget.id}
          id={widget.id}
          className="rounded-card border border-border-subtle bg-bg-card p-4"
        >
          <SectionHeader
            title={widget.title}
            accent={widget.accent === "green" ? "blue" : widget.accent}
          />
          <div className="mt-1">
            {widget.items.map((item) => (
              <NewsCard
                key={item.slug}
                variant="sidebar"
                article={{
                  id: item.slug,
                  slug: item.slug,
                  title: item.title,
                  summary: "",
                  channel: "detikNews",
                  category: widget.title,
                  publishedAt: "",
                  relativeTime: item.relativeTime,
                  author: "",
                  editorInitials: "",
                  image: item.image,
                  imageCaption: "",
                  likesCount: 0,
                  commentsCount: 0,
                  tags: [],
                  relatedSlugs: [],
                  tableOfContents: [],
                  content: [],
                  comments: [],
                }}
              />
            ))}
          </div>
        </section>
      ))}
    </aside>
  );
}

