import './Trajetoria.css'
import { trajetoria } from "../../dados";

function Trajetoria(){
    return(
        <section id="trajetoria">
            <h2>Minha trajetória</h2>

            {trajetoria.map((t) =>{
                return(
                    <div key={t.id}>
                        <h3>{t.ano}</h3>

                        <h4>{t.nome}</h4>

                        <p>{t.descricao}</p>
                    </div>
                )
            })}
        </section>
    )
}

export default Trajetoria;