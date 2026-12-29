import type { Metadata } from "next";
import Back from "@/components/site/Back";
import RevealEmail from "@/components/site/RevealEmail";
import { languages } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Contact | Franco Villagra",
  description: "Tell me which app you want to test or build and with which technologies, and I'll send you a written scope proposal.",
  alternates: { canonical: "/en/contacto", languages: languages("/contacto") },
};

export default function ContactoEnPage() {
  return (
    <main id="contenido" className="page">
      <Back href="/en" label="Back to home" />
      <div>
        <h1>Contact</h1>
        <p className="lead">
          Tell me which app you want to test or build and with which technologies, and I&apos;ll send you a written scope proposal. I work
          in writing, in English or Spanish.
        </p>
        <RevealEmail lang="en" />
      </div>
    </main>
  );
}
