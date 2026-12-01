import { sobremim } from "../../dados";

function SobreMim(){
    return(
    <div id="sobremim">
        {sobremim.map((s) => {
            return(
                <p key={s.id}>
                    {s.paragrafo}
                </p>  
            )
        })}
        
    </div>
    )
}

export default SobreMim;