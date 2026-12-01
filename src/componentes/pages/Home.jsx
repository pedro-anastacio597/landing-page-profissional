import { home } from "../../dados";
import './Home.css'

function Home(){
    return (
        <section id="inicio">
            <h1>Meu perfil</h1>
            {home.map((h) => (
                <div key={h.id}>
                    <p className="nome-destaque">{h.nome}</p>
                    <p className="titulo-profissional">{h.tituloprofissional}</p>
                    <p>{h.frase}</p>
                </div>
            ))}
        </section>
    )
}

export default Home;
