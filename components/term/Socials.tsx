"use client";

import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const LINKS = [
  { label: "GitHub", href: "https://github.com/francovillagra", Icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/franco-villagra", Icon: FaLinkedin },
  { label: "Instagram", href: "https://www.instagram.com/franconv_/", Icon: FaInstagram },
];

/** Redes: íconos para las conocidas y "Freelancer" escrito, porque su ícono no se reconoce. */
export default function Socials() {
  return (
    <nav className="soc" aria-label="Redes">
      {LINKS.map(({ label, href, Icon }) => (
        <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
          <Icon aria-hidden="true" focusable="false" />
        </a>
      ))}
      <a className="txt" href="https://www.freelancer.com.ar/u/fvillagradev" target="_blank" rel="noopener noreferrer">
        Freelancer
      </a>
    </nav>
  );
}
