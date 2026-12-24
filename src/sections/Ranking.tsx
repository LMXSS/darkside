import CountUp from '../components/reactbits/CountUp'
import { PONTOS_DERROTA, PONTOS_VITORIA, ranking } from '../data/clan'

export default function Ranking() {
  const maximo = Math.max(1, ranking[0]?.pontos ?? 1)
  return (
    <section className="faixa" id="ranking">
      <div className="conteudo">
        <div className="cabeca">
          <h2>Ranking interno</h2>
          <p>Vitória vale {PONTOS_VITORIA} pontos. Derrota tira {Math.abs(PONTOS_DERROTA)}.</p>
        </div>
        <table className="ranking">
          <thead>
            <tr>
              <th scope="col"><abbr title="Posição">Pos.</abbr></th>
              <th scope="col">Nick</th>
              <th scope="col" className="barra-col"><span className="so-leitor">Proporção de pontos</span></th>
              <th scope="col"><span className="longo">Vitórias</span><abbr className="curto" title="Vitórias">V</abbr></th>
              <th scope="col"><span className="longo">Derrotas</span><abbr className="curto" title="Derrotas">D</abbr></th>
              <th scope="col">Pontos</th>
            </tr>
          </thead>
          <tbody>
            {ranking.map((m, i) => (
              <tr key={m.nick} className={i === 0 ? 'primeiro' : ''}>
                <td className="pos">{i + 1}</td>
                <th scope="row">{m.nick}</th>
                <td className="barra-col" aria-hidden="true">
                  <span style={{ width: `${Math.max(0, (m.pontos / maximo) * 100)}%` }} />
                </td>
                <td>{m.vitorias}</td>
                <td>{m.derrotas}</td>
                <td className="pontos"><CountUp to={m.pontos} duration={1.2} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
