import { useEffect } from "react";

function Alerta({mensaje}) {
    useEffect(() => {
        alert("Estoy trabajando useEffect")
    }, []);

    return (
        <div>
            <h1>Hola estoy trabajando useEffect</h1>
            <p>{mensaje}</p>
        </div>
    )
}

export default Alerta;