import type { Metadata } from "next";
import Link from "next/link";
import Back from "@/components/site/Back";
import { languages } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Sample report | Franco Villagra",
  description:
    "Sample report from a real security review: an authentication API built with Next.js and Supabase, with each finding, its severity and how to fix it.",
  alternates: { canonical: "/en/informe-de-muestra", languages: languages("/informe-de-muestra") },
};

// Versión en inglés de app/(es)/informe-de-muestra/page.tsx. Si se corrige un hallazgo allá, se actualiza acá también.

type Finding = { id: string; sev: "Medium" | "Low"; title: string; fix: string; status: "Fixed" | "Open" };

const FINDINGS: Finding[] = [
  {
    id: "H-01",
    sev: "Medium",
    title: "Preview deployments used the production keys and database",
    fix: "They were separated by environment and the production keys were rotated.",
    status: "Fixed",
  },
  {
    id: "H-02",
    sev: "Low",
    title: "Login takes a different time depending on whether the email exists",
    fix: "Always run the same number of database queries.",
    status: "Open",
  },
  {
    id: "H-03",
    sev: "Low",
    title: "The API connects to the database as the admin user",
    fix: "Create a dedicated API user with access to its two tables only.",
    status: "Open",
  },
  {
    id: "H-04",
    sev: "Low",
    title: "The database's public roles had permissions they didn't use",
    fix: "Those permissions were removed, including for new tables.",
    status: "Fixed",
  },
  {
    id: "H-05",
    sev: "Low",
    title: "The home page allows inline scripts",
    fix: "Replace that rule with hashes of the site's own scripts.",
    status: "Open",
  },
  {
    id: "H-06",
    sev: "Low",
    title: "Development tools with advisories and the ORM one version behind",
    fix: "Update them and plan the ORM's major version upgrade.",
    status: "Open",
  },
  {
    id: "H-07",
    sev: "Medium",
    title: "Next.js with 7 moderate security advisories",
    fix: "It was updated to a version without those advisories.",
    status: "Fixed",
  },
];

export default function SampleReportPage() {
  return (
    <main id="contenido" className="page">
      <Back href="/en" label="Back to home" />
      <article>
        <p className="eyebrow">Sample report</p>
        <h1>Security review of an authentication API</h1>

        <p className="rep-notice">
          A real review of one of my own projects, authorized by its owner. It contains no client or real user data. This is a short
          version: the report the client receives also includes the evidence and the steps to fix each finding.
        </p>

        <dl className="facts">
          <div>
            <dt>System</dt>
            <dd>
              Sign-up and sign-in API (
              <a href="https://auth-api-security.vercel.app/demo" target="_blank" rel="noopener noreferrer">
                view demo
              </a>
              )
            </dd>
          </div>
          <div>
            <dt>Technologies</dt>
            <dd>Next.js · Prisma · PostgreSQL on Supabase · Vercel</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>December 16, 2026</dd>
          </div>
        </dl>

        <section aria-labelledby="resumen">
          <h2 id="resumen">Summary</h2>
          <p>
            <strong>The API is ready to launch.</strong> There are no serious vulnerabilities, and the two medium-severity findings were
            fixed during the review. The four open items are hardening measures and take 1 to 2 days of work to close.
          </p>
        </section>

        <section aria-labelledby="hallazgos">
          <h2 id="hallazgos">Findings</h2>
          <ul className="rep-findings">
            {FINDINGS.map((f) => (
              <li key={f.id}>
                <p className="rep-meta">
                  {f.id} · {f.sev} · <span className={f.status === "Fixed" ? "rep-ok" : undefined}>{f.status}</span>
                </p>
                <p className="rep-ftitle">{f.title}</p>
                <p>{f.fix}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="bien">
          <h2 id="bien">What is done well</h2>
          <ul className="rep-list">
            <li>Sessions can be revoked, and reusing an old token closes every session on the account.</li>
            <li>Permissions are read from the database on every request, so a role change takes effect immediately.</li>
            <li>Every change runs tests against a real database before it is deployed.</li>
          </ul>
        </section>

        <section aria-labelledby="alcance">
          <h2 id="alcance">Scope</h2>
          <p>
            I reviewed the code, the cloud configuration and the database, with no tests that could take the service down and without
            reading any user data.
          </p>
        </section>

        <p className="rep-sign">Franco Villagra · Web pentester and full stack developer</p>

        <div className="btns">
          <Link className="btn fill" href="/en/contacto">
            Tell me about your project
          </Link>
          <Link className="btn" href="/en/servicio">
            Back to the service
          </Link>
        </div>
      </article>
    </main>
  );
}
