import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Loader2 } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { ENV } from "@/config/env";
import emailjs from "@emailjs/browser";
import { saveCandidate } from "@/lib/candidateRecord";
import { toast } from "sonner";
import heroBg from "@/assets/hero-bg.jpg";

const REGION_KEYS = [
  "join.region.zulia",
  "join.region.falcon",
  "join.region.carabobo",
  "join.region.anzoategui",
  "join.region.monagas",
  "join.region.caracas",
  "join.region.otherVe",
  "join.region.international",
];

const DISCIPLINE_KEYS = [
  "join.disc.drilling",
  "join.disc.production",
  "join.disc.reservoir",
  "join.disc.process",
  "join.disc.mechanical",
  "join.disc.electrical",
  "join.disc.hse",
  "join.disc.construction",
  "join.disc.pipeline",
  "join.disc.projectMgmt",
  "join.disc.logistics",
  "join.disc.admin",
  "join.disc.it",
  "join.disc.other",
];

const EXPERIENCE_KEYS = [
  "join.exp.3-5",
  "join.exp.5-10",
  "join.exp.10-15",
  "join.exp.15-20",
  "join.exp.20+",
];

const AVAILABILITY_KEYS = [
  "join.avail.immediate",
  "join.avail.30",
  "join.avail.60",
  "join.avail.employed",
];

const QUALIFICATION_KEYS = [
  "join.qual.pdvsa",
  "join.qual.international",
  "join.qual.spanish",
  "join.qual.english",
];

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  region: string;
  disciplines: string[];
  otherDiscipline: string;
  experienceLevel: string;
  availability: string;
  qualifications: string[];
  summary: string;
}

const initialFormData: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  region: "",
  disciplines: [],
  otherDiscipline: "",
  experienceLevel: "",
  availability: "",
  qualifications: [],
  summary: "",
};

export default function Join() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const toggleDiscipline = (key: string) => {
    setFormData((prev) => ({
      ...prev,
      disciplines: prev.disciplines.includes(key)
        ? prev.disciplines.filter((x) => x !== key)
        : [...prev.disciplines, key],
    }));
  };

  const toggleQualification = (key: string) => {
    setFormData((prev) => ({
      ...prev,
      qualifications: prev.qualifications.includes(key)
        ? prev.qualifications.filter((x) => x !== key)
        : [...prev.qualifications, key],
    }));
  };

  const isValid =
    formData.firstName.trim() &&
    formData.lastName.trim() &&
    formData.email.trim() &&
    formData.phone.trim() &&
    formData.disciplines.length > 0 &&
    formData.experienceLevel;

  const buildPayload = () => ({
    firstName: formData.firstName.trim(),
    lastName: formData.lastName.trim(),
    email: formData.email.trim(),
    phone: formData.phone.trim(),
    country: formData.country.trim(),
    region: formData.region ? t(formData.region) : "",
    disciplines: formData.disciplines.map((k) => t(k)).join(", "),
    otherDiscipline: formData.otherDiscipline.trim(),
    experienceLevel: formData.experienceLevel ? t(formData.experienceLevel) : "",
    availability: formData.availability ? t(formData.availability) : "",
    qualifications: formData.qualifications.map((k) => t(k)).join(", "),
    summary: formData.summary.trim(),
    submittedAt: new Date().toISOString(),
  });

  const sendToGoogleSheets = async (payload: Record<string, string>) => {
    const sheetsPayload = {
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      phone: payload.phone,
      country: payload.country,
      region: payload.region,
      disciplines: formData.disciplines.map((k) => t(k)),
      otherDiscipline: payload.otherDiscipline,
      experienceLevel: payload.experienceLevel,
      availability: payload.availability,
      pdvsaExperience: formData.qualifications.includes("join.qual.pdvsa"),
      internationalOilExperience: formData.qualifications.includes("join.qual.international"),
      spanishFluent: formData.qualifications.includes("join.qual.spanish"),
      englishFluent: formData.qualifications.includes("join.qual.english"),
      summary: payload.summary,
    };
    await fetch(ENV.GOOGLE_SHEETS_WEBHOOK, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(sheetsPayload),
    });
  };

  const sendConfirmationEmail = async (payload: Record<string, string>) => {
    await emailjs.send(
      ENV.EMAILJS_SERVICE_ID,
      ENV.EMAILJS_TEMPLATE_ID,
      {
        to_email: payload.email,
        from_name: "APOYOMAN",
        first_name: payload.firstName,
        last_name: payload.lastName,
        disciplines: payload.disciplines,
        experience: payload.experienceLevel,
      },
      ENV.EMAILJS_PUBLIC_KEY
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || submitting) return;

    setSubmitting(true);
    const payload = buildPayload();

    try {
      await Promise.allSettled([
        sendToGoogleSheets(payload),
        sendConfirmationEmail(payload),
        saveCandidate(formData).catch((err) => console.error("Candidate record error:", err)),
      ]);

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error("Submission error:", err);
      toast.error(t("join.submitError") || "Error submitting form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <Layout>
        <PageHero image={heroBg} title={t("join.confirmTitle")} description={t("join.confirmText")}>
          <button type="button" onClick={handleReset} className="btn-gold">
            {t("join.confirmButton")}
          </button>
        </PageHero>
      </Layout>
    );
  }

  const set = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData((p) => ({ ...p, [k]: e.target.value }));

  const chip = (active: boolean) =>
    cn(
      "min-h-11 px-4 py-2.5 border text-left text-[15px] transition-colors rounded-[2px]",
      active
        ? "bg-primary border-primary text-white"
        : "bg-white border-input text-foreground hover:border-primary"
    );

  const req = <span className="text-steel" aria-hidden> *</span>;

  return (
    <Layout>
      <PageHero image={heroBg} title={`${t("join.title")} ${t("join.titleAccent")}`} description={t("join.subtitle")} />

      <section className="bg-white py-20 md:py-28">
        <div className="wrap">
          <div className="border-t-[3px] border-primary pt-6">
            <h2 className="text-[32px] text-primary md:text-[44px]">{t("join.whyTitle")}</h2>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="border-t border-border pt-6">
                <h3 className="text-[22px] text-primary">{t(`join.card${n}.title`)}</h3>
                <p className="mt-3 text-steel">{t(`join.card${n}.text`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[112px] border-t-[3px] border-primary pt-6">
              <h2 className="text-[32px] text-primary md:text-[40px]">{t("join.regTitle")}</h2>
              <p className="mt-6 text-[15px] leading-relaxed text-steel">
                <strong className="font-semibold text-foreground">{t("join.privacy")}</strong> {t("join.privacyText")}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-8 bg-white p-6 md:p-10">
            <fieldset>
              <legend className="flex items-baseline gap-4 text-[22px] font-semibold text-primary" style={{ fontStretch: "112%" }}>
                <span className="figure text-[22px] text-steel">1</span>
                {t("join.sectionA")}
              </legend>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field id="firstName" label={<>{t("join.firstName")}{req}</>}>
                  <input id="firstName" className="field" autoComplete="given-name" value={formData.firstName} onChange={set("firstName")} required />
                </Field>
                <Field id="lastName" label={<>{t("join.lastName")}{req}</>}>
                  <input id="lastName" className="field" autoComplete="family-name" value={formData.lastName} onChange={set("lastName")} required />
                </Field>
                <Field id="email" label={<>{t("join.email")}{req}</>}>
                  <input id="email" type="email" className="field" autoComplete="email" value={formData.email} onChange={set("email")} required />
                </Field>
                <Field id="phone" label={<>{t("join.phone")}{req}</>}>
                  <input id="phone" type="tel" className="field" autoComplete="tel" placeholder="+58 412 123 4567" value={formData.phone} onChange={set("phone")} required />
                </Field>
                <Field id="country" label={t("join.country")}>
                  <input id="country" className="field" autoComplete="country-name" placeholder={t("join.countryPlaceholder")} value={formData.country} onChange={set("country")} />
                </Field>
                <Field id="region" label={t("join.region")}>
                  <select id="region" className="field" value={formData.region} onChange={set("region")}>
                    <option value="">{t("join.regionPlaceholder")}</option>
                    {REGION_KEYS.map((key) => (
                      <option key={key} value={key}>{t(key)}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </fieldset>

            <fieldset className="mt-12 border-t border-border pt-10">
              <legend className="sr-only">{t("join.sectionB")}</legend>
              <p aria-hidden className="flex items-baseline gap-4 text-[22px] font-semibold text-primary" style={{ fontStretch: "112%" }}>
                <span className="figure text-[22px] text-steel">2</span>
                {t("join.sectionB")}
              </p>
              <p id="disc-label" className="mt-8 mb-3 text-[15px] font-medium">
                {t("join.disciplines")}{req}
              </p>
              <div role="group" aria-labelledby="disc-label" className="grid gap-2 sm:grid-cols-2">
                {DISCIPLINE_KEYS.map((key) => {
                  const on = formData.disciplines.includes(key);
                  return (
                    <button key={key} type="button" aria-pressed={on} onClick={() => toggleDiscipline(key)} className={chip(on)}>
                      {t(key)}
                    </button>
                  );
                })}
              </div>
              {formData.disciplines.includes("join.disc.other") && (
                <input
                  aria-label={t("join.otherPlaceholder")}
                  className="field mt-3"
                  placeholder={t("join.otherPlaceholder")}
                  value={formData.otherDiscipline}
                  onChange={set("otherDiscipline")}
                />
              )}
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field id="experience" label={<>{t("join.experience")}{req}</>}>
                  <select id="experience" className="field" value={formData.experienceLevel} onChange={set("experienceLevel")}>
                    <option value="">{t("join.experiencePlaceholder")}</option>
                    {EXPERIENCE_KEYS.map((key) => (
                      <option key={key} value={key}>{t(key)}</option>
                    ))}
                  </select>
                </Field>
                <Field id="availability" label={t("join.availability")}>
                  <select id="availability" className="field" value={formData.availability} onChange={set("availability")}>
                    <option value="">{t("join.availabilityPlaceholder")}</option>
                    {AVAILABILITY_KEYS.map((key) => (
                      <option key={key} value={key}>{t(key)}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </fieldset>

            <fieldset className="mt-12 border-t border-border pt-10">
              <legend className="sr-only">{t("join.sectionC")}</legend>
              <p aria-hidden className="flex items-baseline gap-4 text-[22px] font-semibold text-primary" style={{ fontStretch: "112%" }}>
                <span className="figure text-[22px] text-steel">3</span>
                {t("join.sectionC")}
              </p>
              <div className="mt-8 grid gap-2 sm:grid-cols-2">
                {QUALIFICATION_KEYS.map((key) => {
                  const on = formData.qualifications.includes(key);
                  return (
                    <button key={key} type="button" aria-pressed={on} onClick={() => toggleQualification(key)} className={chip(on)}>
                      {t(key)}
                    </button>
                  );
                })}
              </div>
              <div className="mt-8">
                <Field id="summary" label={<>{t("join.summaryLabel")} <span className="font-normal text-steel">{t("join.summaryOptional")}</span></>}>
                  <textarea id="summary" rows={5} className="field h-auto py-3" placeholder={t("join.summaryPlaceholder")} value={formData.summary} onChange={set("summary")} />
                </Field>
              </div>
            </fieldset>

            <div className="mt-12 border-t border-border pt-8">
              <button type="submit" disabled={!isValid || submitting} className="btn-gold w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-45">
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    {t("join.submitting")}
                  </>
                ) : (
                  t("join.submit")
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}

function Field({ id, label, children }: { id: string; label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[15px] font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}
