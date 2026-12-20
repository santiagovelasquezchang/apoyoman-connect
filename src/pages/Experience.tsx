import { Layout } from "@/components/layout/Layout";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { SectionHead } from "@/components/site/SectionHead";
import { useLanguage } from "@/contexts/LanguageContext";
import { caseStudyOrder, displayName, tr, trackRecord } from "@/data/track-record";
import experienceBg from "@/assets/experience-bg.jpg";

function Facts() {
  const { t } = useLanguage();
  const facts = [
    { value: "20+", label: t("exp.stat.years") },
    { value: "1,000+", label: t("exp.stat.workers") },
    { value: "1989", label: t("exp.stat.founded") },
  ];
  return (
    <section className="border-b border-border bg-white">
      <dl className="wrap grid sm:grid-cols-3">
        {facts.map((f, i) => (
          <div key={f.label} className={`py-10 ${i > 0 ? "border-t border-border sm:border-t-0 sm:border-l sm:pl-8" : ""}`}>
            <dt className="sr-only">{f.label}</dt>
            <dd className="figure text-[44px] text-primary md:text-[52px]">{f.value}</dd>
            <dd className="mt-3 text-[15px] text-steel">{f.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function CaseStudy({ studyKey }: { studyKey: string }) {
  const { t } = useLanguage();
  const record = trackRecord.find((r) => r.key === studyKey)!;
  const role = t(`exp.${studyKey}.role`).split("\n").filter(Boolean);

  const meta = [
    { label: t("exp.table.partners"), value: tr(t, record.partners) },
    { label: t("exp.table.workers"), value: record.workers },
    { label: t("exp.table.period"), value: tr(t, record.period) },
  ].filter((m) => m.value !== "—");

  return (
    <article id={studyKey} className="scroll-mt-[96px] border-t border-border py-14 md:py-20 first:border-t-0 first:pt-0">
      <div className="grid gap-10 lg:grid-cols-12">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-[112px]">
            <h3 className="text-[32px] text-primary md:text-[40px]">{displayName(t(`exp.${studyKey}.name`))}</h3>
            <p className="mt-4 text-lg leading-snug text-foreground">{t(`exp.${studyKey}.subtitle`)}</p>
            <dl className="mt-8 border-t border-border">
              {meta.map((m) => (
                <div key={m.label} className="flex justify-between gap-6 border-b border-border py-3 text-[15px]">
                  <dt className="text-steel">{m.label}</dt>
                  <dd className="text-right font-medium">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:col-span-8">
          <section>
            <h4 className="text-[17px] text-primary">{t("exp.label.context")}</h4>
            <p className="mt-3 text-steel">{t(`exp.${studyKey}.context`)}</p>
          </section>
          <section>
            <h4 className="text-[17px] text-primary">{t("exp.label.role")}</h4>
            <ul className="mt-3 border-t border-border">
              {role.map((item) => (
                <li key={item} className="border-b border-border py-2.5 text-[15px]">
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h4 className="text-[17px] text-primary">{t("exp.label.challenge")}</h4>
            <p className="mt-3 text-steel">{t(`exp.${studyKey}.challenge`)}</p>
          </section>
          <section className="border-l-[3px] border-gold pl-5">
            <h4 className="text-[17px] text-primary">{t("exp.label.outcome")}</h4>
            <p className="mt-3">{t(`exp.${studyKey}.outcome`)}</p>
          </section>
        </div>
      </div>
    </article>
  );
}

export default function Experience() {
  const { t } = useLanguage();

  return (
    <Layout>
      <PageHero
        image={experienceBg}
        focus="center 40%"
        title={`${t("experiencePage.title")} ${t("experiencePage.titleAccent")}`}
        description={t("experiencePage.description")}
      />

      <Facts />

      <section className="bg-white py-20 md:py-28">
        <div className="wrap">
          <SectionHead title={t("exp.caseStudies.title")} />
          <div className="mt-14">
            {caseStudyOrder.map((key) => (
              <CaseStudy key={key} studyKey={key} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-white py-20 md:py-28">
        <div className="wrap">
          <SectionHead title={t("exp.summary.title")} lead={t("exp.summary.tagline")} />
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-primary text-[15px] text-primary">
                  <th scope="col" className="py-4 pr-6 font-semibold">{t("exp.table.project")}</th>
                  <th scope="col" className="py-4 pr-6 font-semibold">{t("exp.table.partners")}</th>
                  <th scope="col" className="py-4 pr-6 text-right font-semibold">{t("exp.table.workers")}</th>
                  <th scope="col" className="py-4 text-right font-semibold">{t("exp.table.period")}</th>
                </tr>
              </thead>
              <tbody>
                {caseStudyOrder.map((key) => {
                  const r = trackRecord.find((x) => x.key === key)!;
                  return (
                    <tr key={key} className="border-b border-border align-top">
                      <th scope="row" className="py-5 pr-6 font-semibold">
                        <a href={`#${key}`} className="hover:underline underline-offset-4">
                          {displayName(tr(t, r.project))}
                        </a>
                      </th>
                      <td className="py-5 pr-6 text-steel">{tr(t, r.partners)}</td>
                      <td className="py-5 pr-6 text-right tabular-nums">{r.workers}</td>
                      <td className="py-5 text-right tabular-nums">{tr(t, r.period)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand
        title={t("experiencePage.ctaTitle")}
        description={t("experiencePage.ctaDescription")}
        action={t("experiencePage.ctaButton")}
      />
    </Layout>
  );
}
