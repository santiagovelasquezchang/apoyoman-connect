# Apoyoman — sitio web

Sitio corporativo de Servicios Apoyoman C.A. (reclutamiento, outsourcing de personal y nómina/cumplimiento LOTTT para petróleo, energía e infraestructura en Venezuela; 1989–2007 (la web aún dice 2010), reactivándose en 2026).

## Stack
Vite + React 18 + TypeScript + Tailwind + shadcn/ui (`src/components/ui`, generado — no editar salvo necesidad). Supabase (tabla `leads`) para formularios de contacto; `/join` envía a Google Sheets (webhook) + EmailJS (`src/config/env.ts`) y registra al candidato en la tabla `candidates` de la plataforma interna (`src/lib/candidateRecord.ts`; repo apoyoman-plataforma, proyecto Supabase propio `rrawsljcpwzqdqogpmvg`, claves en `src/config/env.ts`).

## Mapa
- Rutas: `src/App.tsx` → `/`, `/experience`, `/about`, `/contact`, `/join`.
- Textos EN/ES: `src/contexts/LanguageContext.tsx` (todas las cadenas; leer por rangos con grep, es largo). Bloque `en` arriba, `es` empieza ~línea 346.
- Inicio: `src/pages/Index.tsx` (hero, servicios `#services`, línea de tiempo, frase, CTA). Datos de proyectos: `src/data/track-record.ts`.
- Piezas compartidas: `src/components/site/` (Logo, PageHero, SectionHead, CtaBand). `src/components/sections/` y ScrollReveal ya no se usan.

## Diseño
Archivo (ancho 112% en títulos, `.figure` 125% para cifras). Colores en `src/index.css`: navy, steel, stone, gold (solo logo y botón principal). Sin tarjetas con sombra, sin íconos decorativos, sin etiquetas en mayúsculas; secciones separadas por líneas. Una sola animación (`.settle` en los héroes).

## Comandos
`npm run dev` · `npm run build` · `npm run lint` · `npm test`

## Skills del proyecto (`.claude/skills`)
frontend-design (diseño/UI), design-critique, accessibility-review, ux-copy.
