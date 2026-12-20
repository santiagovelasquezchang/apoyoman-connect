import type { ReactNode } from "react";

interface PageHeroProps {
  image: string;
  title: string;
  description?: string;
  children?: ReactNode;
  /** CSS object-position for the photo */
  focus?: string;
}

/** Interior page opener: full-bleed photograph, left-aligned title on a navy gradient. */
export function PageHero({ image, title, description, children, focus = "center" }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-white">
      <img
        src={image}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        style={{ objectPosition: focus }}
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, hsl(211 70% 12% / 0.94) 0%, hsl(211 70% 12% / 0.82) 45%, hsl(211 70% 12% / 0.35) 100%)",
        }}
      />
      <div className="wrap py-20 md:py-28 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="settle text-[40px] md:text-[56px] lg:text-[64px]">{title}</h1>
          {description && (
            <p className="settle settle-2 mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-white/80">
              {description}
            </p>
          )}
          {children && <div className="settle settle-3 mt-9">{children}</div>}
        </div>
      </div>
    </section>
  );
}
