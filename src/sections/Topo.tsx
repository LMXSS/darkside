import { useState } from 'react'
import Logo from '../components/Logo'
import DecryptedText from '../components/reactbits/DecryptedText'
import { cla } from '../data/clan'

const menu = [
  ['Sobre', '#sobre'],
  ['Membros', '#membros'],
  ['Ranking', '#ranking'],
  ['Eventos', '#eventos'],
  ['Recrutamento', '#recrutamento'],
]

export default function Topo() {
  const [aberto, setAberto] = useState(false)
  return (
    <>
      <header className="barra">
        <a className="marca" href="#inicio" aria-label={`${cla.nome}, início`}>
          <Logo />
          <span>{cla.nome}</span>
        </a>
        <button
          className="abre-menu"
          aria-expanded={aberto}
          aria-controls="menu"
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? 'Fechar' : 'Menu'}
        </button>
        <nav id="menu" className={aberto ? 'aberto' : ''} aria-label="Principal">
          {menu.map(([nome, href]) => (
            <a key={href} href={href} onClick={() => setAberto(false)}>{nome}</a>
          ))}
        </nav>
      </header>

      <section className="hero" id="inicio">
        <h1>{cla.nome}</h1>
        <div className="hero-base">
          <p className="lema">
            <DecryptedText text={cla.lema} animateOn="view" sequential speed={10} />
          </p>
          <a className="botao" href="#recrutamento">Entrar no clã</a>
        </div>
      </section>
    </>
  )
}
