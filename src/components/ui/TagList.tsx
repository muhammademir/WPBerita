import Link from "next/link";

interface TagListProps {
  tags: string[];
  variant?: "pill" | "hash";
}

export function TagList({ tags, variant = "pill" }: TagListProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={`/?tag=${encodeURIComponent(tag)}`}
            className={
              variant === "hash"
                ? "inline-flex items-center rounded-pill border border-border-subtle bg-bg-subtle px-3 py-1 text-2xs font-semibold text-detik-blue transition-colors hover:border-detik-blue hover:bg-detik-sky dark:text-detik-sky dark:hover:bg-bg-muted"
                : "inline-flex items-center rounded-pill border border-border-subtle bg-bg-card px-3 py-1.5 text-2xs font-medium text-fg-secondary transition-colors hover:border-detik-orange hover:text-detik-orange"
            }
          >
            {variant === "hash" ? `# ${tag}` : tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}

