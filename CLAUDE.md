# Apoyoman — sitio web

Sitio corporativo de Servicios Apoyoman C.A. (reclutamiento, outsourcing de personal y nómina/cumplimiento LOTTT para petróleo, energía e infraestructura en Venezuela; 1989–2007 (la web aún dice 2010), reactivándose en 2026).

## Stack
Vite + React 18 + TypeScript + Tailwind + shadcn/ui (`src/components/ui`, generado — no editar salvo necesidad). Supabase (tabla `leads`) para formularios de contacto; `/join` envía a Google Sheets (webhook) + EmailJS (`src/config/env.ts`).

## Mapa
- Rutas: `src/App.tsx` → `/`, `/experience`, `/about`, `/contact`, `/join`.
- Textos EN/ES: `src/contexts/LanguageContext.tsx` (todas las cadenas; leer por rangos con grep, es largo). Bloque `en` arriba, `es` empieza ~línea 346.
- Secciones de inicio: `src/components/sections/` (solo Hero y Quote están en uso; WhyChooseUs, CTASection, FlipCard y ServiceInquiryForm existen pero no se montan).
- Animaciones: `src/components/ui/ScrollReveal.tsx`, `src/hooks/use-scroll-animation.ts`, `use-counter-animation.ts`.

## Comandos
`npm run dev` · `npm run build` · `npm run lint` · `npm test`

## Skills del proyecto (`.claude/skills`)
frontend-design (diseño/UI), design-critique, accessibility-review, ux-copy.
