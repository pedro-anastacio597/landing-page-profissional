import './Projetos.css'
import { projetos } from "../../dados";

function Projetos(){
    return(
        <section id="projetos">
            <h2>Meus projetos</h2>

            {projetos.map((projeto) =>{
                return(
                    <div key={projeto.id}>
                        <img src={projeto.imagem} alt={`Imagem do projeto ${projeto.nome}`} />
                        <h3>{projeto.nome}</h3>

                        <p>{projeto.descricao}</p>

                        <h4>Tecnologias usadas</h4>

                        <p>{projeto.tecnologias.join(", ")}</p>

                        <h4>Locais de acesso</h4>

                        <a href={projeto.github} target="_blank" rel="noreferrer">GitHub</a>

                        {projeto.deploy && (
                            <a href={projeto.deploy} target="_blank" rel="noreferrer">Versão online</a>
                        )}
                    </div>
                )
            })}
        </section>    
    )
}

export default Projetos;