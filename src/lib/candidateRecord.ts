import { createClient } from "@supabase/supabase-js";
import { ENV } from "@/config/env";

/** Cliente del proyecto de la plataforma interna. Solo inserta como visitante: sin sesión. */
const platform = createClient(ENV.PLATFORM_SUPABASE_URL, ENV.PLATFORM_SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

/** Lo que el formulario /join guarda, en el formato de la tabla `candidates` de la plataforma interna. */
export interface JoinForm {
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

/** "join.region.anzoategui" → "anzoategui": el código del catálogo es la última parte de la clave de texto. */
const code = (key: string) => key.slice(key.lastIndexOf(".") + 1);
const orNull = (s: string) => s.trim() || null;

export function toCandidateRow(f: JoinForm) {
  return {
    first_name: f.firstName.trim(),
    last_name: f.lastName.trim(),
    email: f.email.trim().toLowerCase(),
    phone: orNull(f.phone),
    country: orNull(f.country),
    region: f.region ? code(f.region) : null,
    disciplines: f.disciplines.map(code),
    other_discipline: orNull(f.otherDiscipline),
    experience_level: f.experienceLevel ? code(f.experienceLevel) : null,
    availability: f.availability ? code(f.availability) : null,
    qualifications: f.qualifications.map(code),
    summary: orNull(f.summary),
    // La política RLS solo deja insertar a visitantes con estos valores.
    source: "web" as const,
    status: "nuevo" as const,
    notes: null,
  };
}

/** Registra al candidato en la plataforma interna. Sin .select(): los visitantes pueden insertar pero no leer.
 *  Un correo ya registrado (23505) no es un error para el visitante: su postulación sigue llegando por la hoja. */
export async function saveCandidate(f: JoinForm) {
  const { error } = await platform.from("candidates").insert(toCandidateRow(f));
  if (error && error.code !== "23505") throw new Error(error.message);
}
