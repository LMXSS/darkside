import { eventos, type Evento } from '../data/clan'

const comoData = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d)
}
const mes = new Intl.DateTimeFormat('pt-BR', { month: 'short' })

function Linha({ e }: { e: Evento }) {
  const d = comoData(e.data)
  return (
    <li>
      <time dateTime={e.data}>
        <b>{String(d.getDate()).padStart(2, '0')}</b>
        <span>{mes.format(d).replace('.', '')} {d.getFullYear()}</span>
      </time>
      <div>
        <h4>{e.nome}</h4>
        <p>{e.detalhe}</p>
        {e.resultado && <p className={e.venceu ? 'resultado bom' : 'resultado'}>{e.resultado}</p>}
      </div>
    </li>
  )
}

export default function Eventos() {
  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)
  const proximos = eventos.filter((e) => comoData(e.data) >= hoje).sort((a, b) => a.data.localeCompare(b.data))
  const passados = eventos.filter((e) => comoData(e.data) < hoje).sort((a, b) => b.data.localeCompare(a.data))

  return (
    <section className="faixa" id="eventos">
      <div className="conteudo">
        <h2>Eventos e torneios</h2>
        <div className="eventos">
          <div>
            <h3>Próximos</h3>
            {proximos.length
              ? <ul>{proximos.map((e) => <Linha key={e.data + e.nome} e={e} />)}</ul>
              : <p className="vazio">Nada marcado por enquanto. As próximas datas saem no Discord.</p>}
          </div>
          <div>
            <h3>Resultados</h3>
            {passados.length
              ? <ul>{passados.map((e) => <Linha key={e.data + e.nome} e={e} />)}</ul>
              : <p className="vazio">O primeiro resultado aparece aqui depois do evento.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
