import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHead } from "@/components/site/SectionHead";
import { useLanguage } from "@/contexts/LanguageContext";
import { displayName, tr, trackRecord } from "@/data/track-record";
import heroBg from "@/assets/hero-bg.jpg";
import servicesBg from "@/assets/services-bg.jpg";

const SERVICES = ["recruiting", "payroll", "outsourcing"] as const;

function Hero() {
  const { t } = useLanguage();
  const facts = [
    { value: "1989", label: t("hero.stat1.label") },
    { value: "20+", label: t("hero.stat2.label") },
    { value: "1,000+", label: t("hero.stat3.label") },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-primary text-white">
      <img src={heroBg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, hsl(211 70% 10% / 0.95) 0%, hsl(211 70% 10% / 0.8) 50%, hsl(211 70% 10% / 0.3) 100%), linear-gradient(0deg, hsl(211 70% 10% / 0.85) 0%, transparent 40%)",
        }}
      />
      <div className="wrap flex flex-col justify-end pt-20 md:min-h-[min(calc(100svh-76px),900px)] md:pt-24">
        <div className="max-w-4xl pb-16 md:pb-24">
          <h1 className="settle text-[44px] leading-[1.02] md:text-[72px] lg:text-[84px]">{t("hero.tagline")}</h1>
          <p className="settle settle-2 mt-7 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
            {t("hero.line1")} {t("hero.line2")}
          </p>
          <div className="settle settle-3 mt-10 flex flex-wrap gap-4">
            <Link to="/experience" className="btn-gold">
              {t("hero.cta")}
            </Link>
            <a href="#services" className="btn-line-light">
              {t("hero.cta2")}
            </a>
          </div>
        </div>

        <dl className="grid grid-cols-3 border-t border-white/25">
          {facts.map((f, i) => (
            <div key={f.label} className={`py-6 md:py-9 ${i > 0 ? "border-l border-white/25 pl-3 sm:pl-8" : "pr-3"}`}>
              <dt className="sr-only">{f.label}</dt>
              <dd className="figure text-[26px] sm:text-[40px] md:text-[52px]">{f.value}</dd>
              <dd className="mt-2 text-[12px] leading-snug text-white/70 sm:mt-3 sm:text-[15px]">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Services() {
  const { t } = useLanguage();
  return (
    <section id="services" className="scroll-mt-[76px] bg-white py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          title={t("services.title")}
          lead={t("services.description")}
          aside={
            <Link to="/contact" className="link-arrow">
              {t("servicesPage.consultation")}
            </Link>
          }
        />

        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {SERVICES.map((s) => (
            <article key={s} className="flex flex-col">
              <h3 className="text-[24px] text-primary">{t(`svc.${s}.title`)}</h3>
              <p className="mt-4 text-steel">{t(`svc.${s}.desc`)}</p>
              <ul className="mt-7 border-t border-border">
                {[1, 2, 3].map((n) => (
                  <li key={n} className="border-b border-border py-4 text-[15px] leading-relaxed">
                    {t(`svc.${s}.f${n}`)}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrackRecord() {
  const { t } = useLanguage();
  return (
    <section className="bg-primary py-20 text-white md:py-28">
      <div className="wrap">
        <SectionHead
          tone="light"
          title={t("exp.caseStudies.title")}
          lead={t("experiencePage.description")}
          aside={
            <Link to="/experience" className="link-arrow text-white">
              {t("hero.cta")}
            </Link>
          }
        />

        <ol className="relative mt-16 grid gap-0 md:grid-cols-5">
          {/* the rail */}
          <span className="absolute left-0 right-0 top-[7px] hidden h-px bg-white/35 md:block" aria-hidden />
          {trackRecord.map((r) => (
            <li
              key={r.key}
              className="relative border-l border-white/25 pb-10 pl-6 md:border-l-0 md:pb-0 md:pl-0 md:pr-6"
            >
              <span className="absolute -left-[7px] top-0 h-[15px] w-[15px] bg-gold md:left-0" aria-hidden />
              <p
                className={`figure whitespace-nowrap pt-0 md:flex md:h-[88px] md:items-end md:pt-10 lg:h-[96px] ${
                  tr(t, r.start).length > 5 ? "text-[40px] md:text-[28px] lg:text-[34px]" : "text-[40px] md:text-[48px] lg:text-[56px]"
                }`}
              >
                {tr(t, r.start)}
              </p>
              <h3 className="mt-5 text-[20px]">{displayName(tr(t, r.project))}</h3>
              <p className="mt-2 text-[15px] leading-snug text-white/65">{tr(t, r.partners)}</p>
              {r.workers !== "—" && (
                <p className="mt-4 text-[15px]">
                  <span className="figure text-[22px]">{r.workers}</span>{" "}
                  <span className="text-white/65">{t("exp.table.workers").toLowerCase()}</span>
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Statement() {
  const { t } = useLanguage();
  return (
    <section className="bg-white">
      <div className="grid md:grid-cols-2">
        <div className="wrap flex items-center py-20 md:py-28 md:pr-16 md:max-w-none md:pl-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))]">
          <blockquote>
            <p className="text-[34px] font-semibold leading-[1.12] text-primary md:text-[48px]" style={{ fontStretch: "112%" }}>
              {t("home.quote")}
            </p>
            <footer className="mt-8 text-[15px] text-steel">Servicios Apoyoman C.A.</footer>
          </blockquote>
        </div>
        <div className="relative min-h-[320px] md:min-h-[560px]">
          <img src={servicesBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

const Index = () => {
  const { t } = useLanguage();
  return (
    <Layout>
      <Hero />
      <Services />
      <TrackRecord />
      <Statement />
      <CtaBand
        title={t("experiencePage.ctaTitle")}
        description={t("experiencePage.ctaDescription")}
        action={t("experiencePage.ctaButton")}
      />
    </Layout>
  );
};

export default Index;
