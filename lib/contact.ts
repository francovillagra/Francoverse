// El correo no se escribe entero en el código para que no quede en el HTML ni sea fácil de levantar por robots:
// se arma en el navegador cuando la persona toca "Mostrar mail" (components/site/RevealEmail.tsx).
const EMAIL_PARTS = ["fvillagra.dev", "gmail.com"] as const;

export function contactEmail(): string {
  return EMAIL_PARTS.join("@");
}

/** Enlace de correo para contar un proyecto (prueba de seguridad o desarrollo), con el asunto y una guía de qué contar ya escritos. */
export function reviewMailto(email: string, lang: "es" | "en" = "es"): string {
  if (lang === "en") return mailto(email, "I'd like to tell you about a project", [
    "Hi Franco, I'd like to tell you about a project.",
    "",
    "What I need (security review, development or both):",
    "Site or app:",
    "Technologies (Next.js, FastAPI, Supabase, others):",
    "What worries me or what I want to secure:",
    "Timeline I have in mind:",
  ]);
  return mailto(email, "Quiero contarte un proyecto", [
    "Hola Franco, quiero contarte un proyecto.",
    "",
    "Qué necesito (prueba de seguridad, desarrollo o las dos):",
    "Sitio o aplicación:",
    "Tecnologías (Next.js, FastAPI, Supabase, otras):",
    "Qué me preocupa o qué quiero asegurar:",
    "Plazo que tengo en mente:",
  ]);
}

function mailto(email: string, subject: string, lines: string[]): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
