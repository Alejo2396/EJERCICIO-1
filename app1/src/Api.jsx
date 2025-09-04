import { useEffect, useState } from "react";

function Api () {
    const [productos, setProductos]=useState([]);

    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
        .then((respuesta) => respuesta.json())
        .then((data)=> setProductos(data))
    },[]);
    return (
        <div>
            <h2>Lista de Productos</h2>
            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>Titulo</th>
                        <th>Descripcion</th>
                        <th>Precio</th>
                        <th>Imagen</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map((producto) => (
                        <tr key={producto.id}>
                            <td>{producto.title}</td>
                            <td>{producto.description}</td>
                            <td>{producto.price}</td>
                            <td>
                                <img
                                    src={producto.image}
                                    alt={producto.title}
                                    style={{ width: "50px" }}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Api;