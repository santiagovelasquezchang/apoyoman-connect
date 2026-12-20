/** Project history shown on Home (timeline) and Experience (case studies + table).
 *  Text values that start with "exp." are translation keys. */
export interface TrackRecordEntry {
  key: string; // case-study key in the translations (exp.<key>.*)
  project: string;
  partners: string;
  workers: string;
  /** Year shown on the timeline (or a translation key) */
  start: string;
  /** Period shown in tables (or a translation key) */
  period: string;
}

export const trackRecord: TrackRecordEntry[] = [
  { key: "maraven", project: "exp.maraven.name", partners: "Maraven, Corpoven, Lagoven, CIED", workers: "—", start: "1989", period: "1989–2010" },
  { key: "otac", project: "OTAC", partners: "exp.otac.partners", workers: "~200", start: "1992", period: "1992–1996" },
  { key: "petrozuata", project: "Petrozuata", partners: "PDVSA + ConocoPhillips", workers: "~300", start: "1996", period: "1996–2007" },
  { key: "ameriven", project: "Ameriven", partners: "PDVSA + ChevronTexaco + ConocoPhillips", workers: "~350", start: "exp.period.2000s", period: "exp.period.2000s" },
  { key: "sincor", project: "Sincor", partners: "PDVSA + TotalEnergies + Statoil", workers: "~320", start: "exp.period.2000s", period: "exp.period.2000s" },
];

/** Order used on the Experience page (largest projects first, as before). */
export const caseStudyOrder = ["petrozuata", "ameriven", "sincor", "maraven", "otac"];

export const tr = (t: (k: string) => string, v: string) => (v.startsWith("exp.") ? t(v) : v);

const ACRONYMS = new Set(["PDVSA", "OTAC", "CIED"]);
const SMALL = new Set(["Y", "DE", "DEL", "LA", "AND", "OF"]);

/** Project names are stored in capitals; show them in title case, keeping acronyms. */
export function displayName(name: string) {
  return name
    .split(" ")
    .map((w, i) => {
      if (ACRONYMS.has(w) || w === "&") return w;
      if (i > 0 && SMALL.has(w)) return w.toLowerCase();
      return w.charAt(0) + w.slice(1).toLowerCase();
    })
    .join(" ");
}
