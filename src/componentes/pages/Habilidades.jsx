import './Habilidades.css'
import { habilidades } from "../../dados";

function Habilidades(){
    const grupos = [
        "desenvolvimento",
        "infraestrutura",
        "ferramentas",
        "comportamentais"
    ]


    return(
        <section id="habilidades">
            <h2>Minhas habilidades</h2>

            {grupos.map((grupo) => {
                return(
                    <div key={grupo}>
                        <h3>{grupo}</h3>

                        {habilidades.map((habilidade) =>{
                            return(
                                habilidade.grupo === grupo && (
                                    <p key={habilidade.id}>
                                        {habilidade.nome}
                                    </p>
                                )
                            )
                        })}
                    </div>
                )
            })}
        </section>    
    )
    
}

export default Habilidades;