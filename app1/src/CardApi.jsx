import { useEffect , useState } from "react"
function CardApi() {
    //hook=>
    const[resultados, setResultados]=useState([])
    useEffect (() => {
        cargarDatos()
    },[])
    function cargarDatos() {
        fetch('https://dummyjson.com/posts')
            .then((res) => res.json())
            .then((data) => setResultados(data.posts))
    }
    return (
        <div>
            {
                resultados.map((datos) => (
                    <div style={{border: "1px solid blue" , padding: "15px" , backgroundColor: "blue", color: "white"}} >
                        <p>{datos.title}</p>
                        <p>{datos.body}</p>
                    </div>
                ))
            }
        </div>
    )
}
export default CardApi;

