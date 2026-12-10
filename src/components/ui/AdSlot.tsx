interface AdSlotProps {
  variant: "rectangle" | "promobox" | "skybanner";
  label?: string;
}

const variantClasses: Record<AdSlotProps["variant"], string> = {
  rectangle: "mx-auto h-[250px] w-full max-w-[300px]",
  promobox: "mx-auto h-[250px] w-full max-w-[400px]",
  skybanner: "h-[600px] w-[160px]",
};

export function AdSlot({ variant, label = "ADVERTISEMENT" }: AdSlotProps) {
  return (
    <aside
      aria-label={label}
      className={`${variantClasses[variant]} flex flex-col items-center justify-center rounded-card border border-dashed border-border-strong bg-bg-subtle text-center text-fg-muted`}
    >
      <span className="text-2xs font-semibold uppercase tracking-label">
        {label}
      </span>
      <span className="mt-1 text-2xs">Slot Iklan</span>
    </aside>
  );
}

