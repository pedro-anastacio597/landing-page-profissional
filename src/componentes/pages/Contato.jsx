import './Contato.css'
import { contato } from "../../dados";

function Contato(){
    return (
        <section id="contato">
            <h2>Contato</h2>
            {contato.map((item) => (
                <div className="contato-item" key={item.id}>
                    <h3>Email</h3>
                    <a href={`mailto:${item.email}`}>{item.email}</a>
                    <h3>LinkedIn</h3>
                    <a href={item.linkdin.startsWith('http') ? item.linkdin : `https://${item.linkdin}`} target="_blank" rel="noreferrer">Meu LinkedIn</a>
                    <h3>GitHub</h3>
                    <a href={item.github} target="_blank" rel="noreferrer">Meu GitHub</a>
                </div>
            ))}
        </section>
    )
}

export default Contato;