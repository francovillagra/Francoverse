/** Una línea de terminal: el usuario, la carpeta y el comando que "abre" lo que se ve debajo. */
export default function Prompt({ cmd, cursor = false }: { cmd: string; cursor?: boolean }) {
  return (
    <p className="cmd">
      <span className="u">franco@kali</span>:<span className="p">~$</span> {cmd}
      {cursor && <span className="cur" aria-hidden="true" />}
    </p>
  );
}
