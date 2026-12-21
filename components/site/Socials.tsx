/**
 * Redes escritas con su nombre: se leen de un vistazo y no dependen de íconos.
 * Upwork y Workana quedan preparados con la dirección vacía: un perfil sin trabajos resta más de lo que suma, así que se
 * muestran recién cuando Franco mande el enlace de su perfil público con la primera reseña. Los que no tienen dirección
 * no se dibujan ni quedan en el HTML.
 */
const LINKS = [
  { label: "GitHub", href: "https://github.com/francovillagra" },
  { label: "LinkedIn", href: "https://linkedin.com/in/franco-villagra" },
  { label: "Instagram", href: "https://www.instagram.com/franconv_/" },
  { label: "Freelancer", href: "https://www.freelancer.com.ar/u/fvillagradev" },
  { label: "Upwork", href: "" },
  { label: "Workana", href: "" },
];

export default function Socials({ label = "Redes" }: { label?: string }) {
  return (
    <nav className="soc" aria-label={label}>
      {LINKS.filter(({ href }) => href).map(({ label: name, href }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer">
          {name}
        </a>
      ))}
    </nav>
  );
}
