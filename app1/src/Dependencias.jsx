//Dependencias useEffect => Usuario va a escribir un nombre y mostrar el valor del input actualizado

import { useEffect , useState } from "react"

function Dependencias () {
    const [nombre , setNombre]=useState("")
    useEffect(()=>{
        if (nombre !== "") {
            alert(`El nombre es: ${nombre}`);
        }
    }, [nombre]);
    return (
        <div>
            <p>Escriba su Nombre</p>
            <input type="text" placeholder="Escriba su Nombre" onChange={(event)=>setNombre(event.target.value)}></input>
        </div>
    )
}
export default Dependencias;