import { servicos } from "../../dados";

function Servicos(){
    return(
        <div id="servicos">
            <h2>Meus serviços</h2>

            {servicos.map((servico)  =>{
                <div key={servico.id}>
                    <h3>{servico.nome}</h3>
                    <p>{servico.descricao}</p>
                </div>
            })}
            
        </div>
    )
}

export default  Servicos;