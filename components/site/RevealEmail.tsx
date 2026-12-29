"use client";

import { useState } from "react";
import { contactEmail, reviewMailto } from "@/lib/contact";
import { UI, type Lang } from "@/lib/i18n";

/**
 * El correo no está escrito en el HTML: se arma en el navegador recién cuando la persona toca "Mostrar mail".
 * Así no lo levantan los robots que juntan direcciones para mandar spam.
 */
export default function RevealEmail({ lang = "es" }: { lang?: Lang }) {
  const t = UI[lang];
  const [email, setEmail] = useState<string | null>(null);
  const [copy, setCopy] = useState<string>(t.copy);

  if (!email) {
    return (
      <div className="btns">
        <button className="btn fill" type="button" onClick={() => setEmail(contactEmail())}>
          {t.showEmail}
        </button>
      </div>
    );
  }

  const onCopy = () => {
    navigator.clipboard.writeText(email).then(
      () => setCopy(t.copied),
      () => setCopy(t.copyByHand),
    );
  };

  return (
    <div className="btns">
      <p className="mail">{email}</p>
      <a className="btn fill" href={reviewMailto(email, lang)}>
        {t.writeMe}
      </a>
      <button className="btn" type="button" onClick={onCopy}>
        {copy}
      </button>
    </div>
  );
}
