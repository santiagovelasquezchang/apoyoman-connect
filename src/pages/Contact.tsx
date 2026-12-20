import { Layout } from "@/components/layout/Layout";
import { Mail, Clock } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import contactBg from "@/assets/contact-bg.jpg";

export default function Contact() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const contactInfo = [
    {
      icon: Mail,
      title: t("contact.email"),
      details: ["info@apoyoman.com"],
    },
    {
      icon: Clock,
      title: t("contact.hours"),
      details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 1:00 PM"],
    },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("leads").insert({
        full_name: formData.name,
        email: formData.email,
        company: formData.company || null,
        message: formData.message || null,
        source_page: "contact",
      });

      if (error) throw error;

      toast({
        title: t("contactPage.successTitle"),
        description: t("contactPage.successDescription"),
      });

      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Error",
        description: "Hubo un error al enviar el mensaje. Intenta de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <PageHero image={contactBg} title={`${t("contactPage.title")} ${t("contactPage.titleAccent")}`} description={t("contactPage.description")} />

      <section className="bg-white py-20 md:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="border-t-[3px] border-primary pt-6">
              <h2 className="text-[28px] text-primary md:text-[32px]">{t("contactPage.infoTitle")}</h2>
            </div>
            <dl className="mt-8 border-t border-border">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex gap-4 border-b border-border py-6">
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <div>
                    <dt className="font-semibold">{item.title}</dt>
                    {item.details.map((d) => (
                      <dd key={d} className="mt-1 text-[15px] text-steel">
                        {d.includes("@") ? (
                          <a href={`mailto:${d}`} className="text-primary underline underline-offset-4">
                            {d}
                          </a>
                        ) : (
                          d
                        )}
                      </dd>
                    ))}
                  </div>
                </div>
              ))}
            </dl>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t-[3px] border-primary pt-6">
              <h2 className="text-[28px] text-primary md:text-[32px]">{t("contactPage.formTitle")}</h2>
            </div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <Field id="name" label={`${t("contactPage.formName")} *`}>
                  <input id="name" name="name" className="field" autoComplete="name" value={formData.name} onChange={handleChange} required />
                </Field>
                <Field id="email" label={`${t("contactPage.formEmail")} *`}>
                  <input id="email" name="email" type="email" className="field" autoComplete="email" value={formData.email} onChange={handleChange} required />
                </Field>
              </div>
              <div className="grid gap-7 sm:grid-cols-2">
                <Field id="company" label={t("contactPage.formCompany")}>
                  <input id="company" name="company" className="field" autoComplete="organization" value={formData.company} onChange={handleChange} />
                </Field>
                <Field id="phone" label={t("contactPage.formPhone")}>
                  <input id="phone" name="phone" type="tel" className="field" autoComplete="tel" value={formData.phone} onChange={handleChange} />
                </Field>
              </div>
              <Field id="message" label={`${t("contactPage.formMessage")} *`}>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="field h-auto py-3"
                  placeholder={t("contactPage.formMessagePlaceholder")}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </Field>
              <button type="submit" className="btn-navy disabled:opacity-60" disabled={isSubmitting}>
                {isSubmitting ? t("contactPage.formSubmitting") : t("contactPage.formSubmit")}
              </button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[15px] font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}
