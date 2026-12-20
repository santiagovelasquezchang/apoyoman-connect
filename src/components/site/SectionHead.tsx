import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Section heading: a heavy rule, the title, an optional lead and an aside (usually a link). */
export function SectionHead({
  title,
  lead,
  aside,
  tone = "dark",
  className,
}: {
  title: string;
  lead?: string;
  aside?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <div className={cn("border-t-[3px] pt-6", light ? "border-white" : "border-primary", className)}>
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <h2 className={cn("text-[32px] md:text-[44px]", light ? "text-white" : "text-primary")}>{title}</h2>
          {lead && (
            <p className={cn("mt-5 measure text-lg", light ? "text-white/75" : "text-steel")}>{lead}</p>
          )}
        </div>
        {aside && <div className="md:col-span-4 md:justify-self-end">{aside}</div>}
      </div>
    </div>
  );
}
