import Topography from './components/reactbits/Topography'
import Topo from './sections/Topo'
import Sobre from './sections/Sobre'
import Membros from './sections/Membros'
import Ranking from './sections/Ranking'
import Eventos from './sections/Eventos'
import Recrutamento from './sections/Recrutamento'
import Rodape from './sections/Rodape'

export default function App() {
  return (
    <>
      {/* Curvas de nível de um mapa militar. Reagem ao mouse e ao clique. */}
      <div className="fundo" aria-hidden="true">
        <Topography
          color="#e5192a"
          lineCount={20}
          lineWidth={1.1}
          tilt={34}
          speed={0.22}
          morph={0.25}
          glow={0.7}
          brightness={1.7}
          fog={0.4}
          elevation={1.25}
          markers="plus"
          clickEffect="pulse"
          dpr={1.5}
        />
      </div>
      <Topo />
      <main>
        <Sobre />
        <Membros />
        <Ranking />
        <Eventos />
        <Recrutamento />
      </main>
      <Rodape />
    </>
  )
}
