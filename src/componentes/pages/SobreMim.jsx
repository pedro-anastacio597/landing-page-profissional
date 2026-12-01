import './SobreMim.css'
import { sobremim } from "../../dados";

function SobreMim(){
    return(
    <section id="sobremim">
        <h2>Sobre mim</h2>
        {sobremim.map((s) => {
            return(
                <p key={s.id}>
                    {s.paragrafo}
                </p>  
            )
        })}
        
    </section>
    )
}

export default SobreMim;