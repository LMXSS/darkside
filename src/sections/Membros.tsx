import Avatar from '../components/Avatar'
import PixelCard from '../components/reactbits/PixelCard'
import { membros } from '../data/clan'

const CORES = ['#e5192a', '#8f0f1b', '#4a070e']

export default function Membros() {
  return (
    <section className="faixa" id="membros">
      <div className="conteudo">
        <h2>Membros</h2>
        <ul className="membros">
          {membros.map((m) => (
            <li key={m.nick}>
              <PixelCard className="cartao" colors={CORES} glowColor="#e5192a" gap={7} radius={0} intro={false} origin="pointer" noFocus>
                <div className="retrato">
                  {m.foto ? <img src={m.foto} alt="" loading="lazy" /> : <Avatar tipo={m.avatar} />}
                </div>
                <div className="ficha">
                  <h3>{m.nick}</h3>
                  <p>{m.cargo}</p>
                </div>
              </PixelCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
