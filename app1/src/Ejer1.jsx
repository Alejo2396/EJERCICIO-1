import { useEffect, useState } from "react";

function Ejer1() {
  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=10")
      .then(res => res.json())
      .then(data => setUsuarios(data.results))
  }, [])

  return (
    <div>
      <h2>Lista de Usuarios</h2>
      <table border={1}>
        <thead>
          <tr>
            <th>Foto</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>País</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((user) => (
            <tr>
              <td><img src={user.picture.thumbnail} alt="foto" /></td>
              <td>{user.name.first} {user.name.last}</td>
              <td>{user.email}</td>
              <td>{user.location.country}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export default Ejer1;