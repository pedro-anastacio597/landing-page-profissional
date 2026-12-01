import './App.css'
import Cabecalho from './componentes/Cabecalho'
import Rodape from './componentes/Rodape'
import Home from './componentes/pages/Home'
import Servicos from './componentes/pages/Servicos'
import SobreMim from './componentes/pages/SobreMim'
import Habilidades from './componentes/pages/Habilidades'
import Projetos from './componentes/pages/Projetos'
import Trajetoria from './componentes/pages/Trajetoria'
import Contato from './componentes/pages/Contato'

function App() {
  return(
    <div>
      <Cabecalho/>

      <main className="conteudo-principal">
        <Home/>
        <SobreMim />
        <Servicos />
        <Habilidades />
        <Projetos />
        <Trajetoria />
        <Contato />
      </main>

      <Rodape/>
    </div>
  )
}

export default App
