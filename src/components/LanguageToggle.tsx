import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  const options = [
    { code: "es" as const, label: "ES", name: "Español" },
    { code: "en" as const, label: "EN", name: "English" },
  ];

  return (
    <div className={cn("flex items-center text-[13px] font-semibold", className)} role="group" aria-label="Language">
      {options.map((o, i) => (
        <span key={o.code} className="flex items-center">
          {i > 0 && <span className="mx-1.5 h-3 w-px bg-current opacity-30" aria-hidden />}
          <button
            type="button"
            onClick={() => setLanguage(o.code)}
            aria-pressed={language === o.code}
            aria-label={o.name}
            className={cn(
              "px-1 py-1 transition-opacity",
              language === o.code ? "opacity-100" : "opacity-50 hover:opacity-90"
            )}
          >
            {o.label}
          </button>
        </span>
      ))}
    </div>
  );
}
