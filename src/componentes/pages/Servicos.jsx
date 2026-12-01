import './Servicos.css'
import { servicos } from "../../dados";

function Servicos(){
    return(
        <section id="servicos">
            <h2>Meus serviços</h2>

            {servicos.map((servico) => (
                <div className="cartao-servico" key={servico.id}>
                    <h3>{servico.nome}</h3>
                    <p>{servico.descricao}</p>
                </div>
            ))}
            
        </section>
    )
}

export default  Servicos;