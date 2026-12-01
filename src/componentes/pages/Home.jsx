import { Link } from "react-router-dom"
import { home } from "../../dados";

function Home(){
    <div id="inicio">
        <h1>Meu perfil</h1>

        {home.map((h) =>{
            return(
                <div key={h.id}>
                    <p>Nome: {h.nome}</p>
                    <p>Título profissional: {h.tituloprofissional}</p>
                    <p>{h.frase}</p>
                </div>
            )
        })}
    </div>
}

export default Home;