import { cn } from "@/lib/utils";

/** Apoyoman mark: the split "A" with the gold crossbar, then the wordmark. */
export function Logo({ tone = "navy", className }: { tone?: "navy" | "white"; className?: string }) {
  const ink = tone === "white" ? "#FFFFFF" : "hsl(var(--primary))";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
        <path d="M17.2 5 5 35.5l7.4-2.6L19.6 9.6z" fill={ink} />
        <path d="M21 5h4.8L36 35.5l-7.6-2.8z" fill={ink} />
        <path d="M13.4 27.6h14.2l1.6 4.4H11.8z" fill={ink} />
        <rect x="12.6" y="22.2" width="15.8" height="2.6" fill="hsl(var(--gold))" />
      </svg>
      <span
        className="text-[21px] font-bold leading-none"
        style={{ color: ink, fontStretch: "118%", letterSpacing: "0.01em" }}
      >
        APOYOMAN
      </span>
    </span>
  );
}
