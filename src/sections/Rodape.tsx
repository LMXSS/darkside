import Logo from '../components/Logo'
import { cla } from '../data/clan'

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="conteudo">
        <a className="marca" href="#inicio"><Logo tamanho={44} /><span>{cla.nome}</span></a>
        <nav aria-label="Redes do clã">
          {cla.links.map((l) => <a key={l.nome} href={l.url} target="_blank" rel="noreferrer">{l.nome}</a>)}
        </nav>
        <a href={`mailto:${cla.email}`}>{cla.email}</a>
        <p>
          {cla.conteudoDeExemplo && 'Nicks, números, eventos e contatos deste site são exemplos. '}
          Site de fãs, sem vínculo com a Bohemia Interactive.
        </p>
      </div>
    </footer>
  )
}
