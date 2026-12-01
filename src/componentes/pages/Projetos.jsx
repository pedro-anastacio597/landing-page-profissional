import { projetos } from "../../dados";

function Projetos(){
    return(
        <div id="projetos">
            <h2>Meus proejtos</h2>

            {projetos.map((projeto) =>{
                return(
                    <div key={projeto.id}>
                        <img src={projeto.imagem} alt="" />
                        <h3>{projeto.nome}</h3>

                        <p>{projeto.descricao}</p>

                        <h4>Tecnologias usadas</h4>

                        <p>{projeto.tecnologias}</p>

                        <h4>Locais de acesso</h4>

                        <a href={projeto.github} target="_blank">{projeto.github}</a>

                        {projeto.deploy && (
                            <a href={projeto.deploy} target="_blank">{projeto.deploy}</a>
                        )}
                    </div>
                )
            })}
        </div>    
    )
}

export default Projetos;