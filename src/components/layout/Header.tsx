import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

import { LanguageToggle } from "@/components/LanguageToggle";
import { Logo } from "@/components/site/Logo";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const links = [
    { name: t("nav.services"), href: "/#services" },
    { name: t("nav.experience"), href: "/experience" },
    { name: t("nav.about"), href: "/about" },
    { name: t("nav.contact"), href: "/contact" },
  ];

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  const isActive = (href: string) =>
    href.includes("#") ? location.pathname === "/" && location.hash === href.slice(1) : location.pathname === href;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="wrap flex h-[76px] items-center justify-between gap-8">
        <Link to="/" aria-label="Apoyoman — inicio">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-9" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className={cn(
                "relative py-7 text-[15px] font-medium transition-colors",
                isActive(l.href) ? "text-primary" : "text-foreground/75 hover:text-primary"
              )}
            >
              {l.name}
              {isActive(l.href) && <span className="absolute inset-x-0 bottom-0 h-[3px] bg-primary" />}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <LanguageToggle className="text-primary" />
          <Link to="/join" className="btn-navy h-10 px-5 text-[14px]">
            {t("nav.join")}
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden -mr-2 p-2 text-primary"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <nav className="wrap flex flex-col py-2" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className={cn(
                  "py-4 text-lg font-medium border-b border-border last:border-0",
                  isActive(l.href) ? "text-primary" : "text-foreground"
                )}
              >
                {l.name}
              </Link>
            ))}
            <div className="flex items-center justify-between py-5">
              <LanguageToggle className="text-primary text-[15px]" />
              <Link to="/join" className="btn-navy h-11">
                {t("nav.join")}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
