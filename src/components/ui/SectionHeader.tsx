import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  href?: string;
  ctaLabel?: string;
  accent?: "blue" | "orange" | "red";
}

const accentBorderClass: Record<NonNullable<SectionHeaderProps["accent"]>, string> = {
  blue: "border-detik-blue",
  orange: "border-detik-orange",
  red: "border-detik-red",
};

export function SectionHeader({
  title,
  href,
  ctaLabel = "Lihat Selengkapnya",
  accent = "blue",
}: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border-subtle pb-2">
      <h2
        className={`border-l-4 ${accentBorderClass[accent]} pl-3 text-md-ui font-bold text-detik-blue dark:text-detik-sky`}
      >
        {title}
      </h2>
      {href ? (
        <Link
          href={href}
          className="text-2xs font-semibold text-detik-blue-light transition-colors hover:text-detik-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-detik-blue"
        >
          {ctaLabel} &rsaquo;
        </Link>
      ) : null}
    </div>
  );
}

