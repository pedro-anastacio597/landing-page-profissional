import { contato } from "../../dados";

function Contato(){
    return(
        <div id="contato">
            <h2>Contato</h2>

            <h3>Email</h3>
            <a href={contato.email}>{contato.email}</a>

            <h3>LinkdIn</h3>
            <a href={contato.linkdin}>{contato.linkdin}</a>

            <h3>GitHub</h3>
            <a href={contato.github}>{contato.github}</a>
        </div>
    )    
}

export default Contato;