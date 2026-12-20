// Public configuration values for client-side integrations
// These are publishable keys safe to include in the codebase

export const ENV = {
  GOOGLE_SHEETS_WEBHOOK: "https://script.google.com/macros/s/AKfycbwU_4Y59jQUoHYPaIfFLsoywiSWmR-_6rMD2Ww6Y6XQ6zqn_mx9Rj_UE32LNCMqeADD/exec",
  EMAILJS_SERVICE_ID: "service_mrbe3ak",
  EMAILJS_TEMPLATE_ID: "template_lz16x8c",
  EMAILJS_PUBLIC_KEY: "cgdYAJDF6zPJpNgZ3",
  // Plataforma interna (repo apoyoman-plataforma): proyecto Supabase propio, distinto del de Lovable (tabla leads).
  PLATFORM_SUPABASE_URL: "https://rrawsljcpwzqdqogpmvg.supabase.co",
  PLATFORM_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_pBOMup0orMUVG4stc-MJhA_aYLWMIra",
} as const;
