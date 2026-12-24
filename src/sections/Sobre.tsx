import { cla } from '../data/clan'

export default function Sobre() {
  return (
    <section className="faixa" id="sobre">
      <div className="conteudo sobre">
        <div>
          <h2>Sobre o clã</h2>
          {cla.historia.map((p) => <p className="historia" key={p}>{p}</p>)}
        </div>
        <div>
          <h3>Regras da casa</h3>
          <dl className="regras">
            {cla.regras.map(([titulo, texto]) => (
              <div key={titulo}>
                <dt>{titulo}</dt>
                <dd>{texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
