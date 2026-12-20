import { Layout } from "@/components/layout/Layout";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { SectionHead } from "@/components/site/SectionHead";
import { useLanguage } from "@/contexts/LanguageContext";
import aboutBg from "@/assets/about-bg.jpg";
import ctaBg from "@/assets/cta-bg.jpg";

export default function About() {
  const { t } = useLanguage();

  const facts = [
    { value: "1989", label: t("about.fact.founded") },
    { value: "20+", label: t("about.fact.years") },
    { value: "1,000+", label: t("about.fact.workers") },
    { value: "5", label: t("about.fact.projects") },
  ];
  const advantages = [1, 2, 3, 4, 5];
  const values = [1, 2, 3, 4];

  return (
    <Layout>
      <PageHero
        image={aboutBg}
        title={`${t("aboutPage.title")} ${t("aboutPage.titleAccent")}`}
        description={t("aboutPage.description")}
      />

      <section className="bg-white py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[32px] text-primary md:text-[44px]">{t("about.whatTitle")}</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed measure">
              <p>{t("about.whatP1")}</p>
              <p className="text-steel">{t("about.whatP2")}</p>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border-t-[3px] border-primary pt-5">
              <p className="text-[20px] font-semibold text-primary" style={{ fontStretch: "112%" }}>
                {t("about.established")}
              </p>
              <p className="mt-2 text-[15px] text-steel">{t("about.establishedSub")}</p>
            </div>
            <dl className="mt-8 grid grid-cols-2 border-t border-border">
              {facts.map((f, i) => (
                <div
                  key={f.label}
                  className={`border-b border-border py-6 ${i % 2 === 1 ? "border-l pl-6" : "pr-6"}`}
                >
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="figure text-[36px] text-primary">{f.value}</dd>
                  <dd className="mt-2 text-[14px] leading-snug text-steel">{f.label}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-primary py-20 text-white md:py-28">
        <img src={ctaBg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.08]" />
        <div className="wrap">
          <SectionHead tone="light" title={t("aboutPage.valuesTitle")} />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((n) => (
              <div key={n} className="border-t border-white/30 pt-6">
                <h3 className="text-[24px]">{t(`about.val${n}.title`)}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/75">{t(`about.val${n}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="wrap">
          <SectionHead title={t("about.advTitle")} />
          <dl className="mt-14 grid gap-x-16 md:grid-cols-2">
            {advantages.map((n) => (
              <div key={n} className="grid gap-2 border-b border-border py-7 sm:grid-cols-5 sm:gap-6">
                <dt className="text-[19px] font-semibold text-primary sm:col-span-2" style={{ fontStretch: "108%" }}>
                  {t(`about.adv${n}.title`)}
                </dt>
                <dd className="text-[15px] leading-relaxed text-steel sm:col-span-3">{t(`about.adv${n}.desc`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand
        title={t("aboutPage.ctaTitle")}
        description={t("aboutPage.ctaDescription")}
        action={t("aboutPage.ctaButton")}
      />
    </Layout>
  );
}
