import { Link } from "react-router-dom";
import { Logo } from "@/components/site/Logo";
import { useLanguage } from "@/contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const nav = [
    { name: t("nav.home"), href: "/" },
    { name: t("nav.experience"), href: "/experience" },
    { name: t("nav.about"), href: "/about" },
    { name: t("nav.contact"), href: "/contact" },
    { name: t("nav.join"), href: "/join" },
  ];
  const services = [t("footer.service1"), t("footer.service2"), t("footer.service3")];

  return (
    <footer className="bg-primary text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Logo tone="white" />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/70">{t("footer.description")}</p>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-[15px] font-semibold">{t("footer.quickLinks")}</h2>
          <ul className="mt-5 space-y-3 text-[15px]">
            {nav.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="text-white/70 hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-[15px] font-semibold">{t("footer.services")}</h2>
          <ul className="mt-5 space-y-3 text-[15px] text-white/70">
            {services.map((s) => (
              <li key={s}>
                <Link to="/#services" className="hover:text-white">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-[15px] font-semibold">{t("footer.contact")}</h2>
          <a href="mailto:info@apoyoman.com" className="mt-5 block text-[15px] text-white/70 hover:text-white">
            info@apoyoman.com
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-2 py-6 text-[13px] text-white/55 sm:flex-row sm:justify-between">
          <p>
            © {year} Servicios Apoyoman C.A. {t("footer.rights")}
          </p>
          <p>Venezuela</p>
        </div>
      </div>
    </footer>
  );
}
