const LINKS = [
  { label: "GitHub", href: "https://github.com/francovillagra" },
  { label: "LinkedIn", href: "https://linkedin.com/in/franco-villagra" },
  { label: "Instagram", href: "https://www.instagram.com/franconv_/" },
  { label: "Freelancer", href: "https://www.freelancer.com.ar/u/fvillagradev" },
];

/** Redes escritas con su nombre: se leen de un vistazo y no dependen de íconos. */
export default function Socials({ label = "Redes" }: { label?: string }) {
  return (
    <nav className="soc" aria-label={label}>
      {LINKS.map(({ label: name, href }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer">
          {name}
        </a>
      ))}
    </nav>
  );
}
