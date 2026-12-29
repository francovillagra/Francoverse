import type { Metadata } from "next";
import Link from "next/link";
import Back from "@/components/site/Back";
import { languages } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Security review of your web app | Franco Villagra",
  description:
    "I test your web app with ethical hacking techniques and deliver every finding with its fix. The report arrives within 7 business days.",
  alternates: { canonical: "/en/servicio", languages: languages("/servicio") },
};

const STEPS = [
  ["Written scope and authorization", "We agree on what gets tested, how and when. I don't run any test without written authorization from the app's owner."],
  ["Reconnaissance", "I map what the app reveals from the outside."],
  ["Testing", "I look for the most common and most serious web vulnerabilities (OWASP Top 10)."],
  ["Report", "Every finding with its severity, the evidence and how to fix it, plus a 30-minute call."],
  ["Fix and verification", "I help you fix the issues and test again to confirm each one is closed."],
] as const;

export default function ServicioEnPage() {
  return (
    <main id="contenido" className="page">
      <Back href="/en" label="Back to home" />
      <div>
        <h1>Security review of your web app</h1>
        <p className="lead">
          I test your web app with ethical hacking techniques and deliver every finding with its fix. The report arrives within 7 business
          days.
        </p>
        <ol className="steps">
          {STEPS.map(([title, text]) => (
            <li key={title}>
              <b>{title}</b>
              {text}
            </li>
          ))}
        </ol>
        <p className="m">I only test what is within the agreed scope, and never systems without their owner&apos;s permission.</p>

        <h2>Secure development</h2>
        <p>
          I also build apps with Next.js, FastAPI and Supabase, with security designed in from the start: sign-in, role-based permissions
          and protected data.
        </p>
        <p className="m">Background: 8 years as a government auditor.</p>

        <div className="btns">
          <Link className="btn fill" href="/en/contacto">
            Tell me about your project
          </Link>
          <Link className="btn" href="/en/informe-de-muestra">
            See the sample report
          </Link>
        </div>
      </div>
    </main>
  );
}
