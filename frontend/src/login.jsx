import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const iniciarSesion = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const respuesta = await fetch("http://localhost:8000/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (respuesta.ok) {
        const data = await respuesta.json();
        localStorage.setItem("usuario", data.username || username);
        navigate("/inicio");
      } else {
        setError("Credenciales incorrectas");
      }
    } catch (err) {
      setError("No se pudo conectar con el backend");
    }
  };

  return (
    <div className="pagina-contenedor">
      <header className="barra-superior">
        <h2 className="titulo-barra">🌸 App Jardinería - Flores</h2>
        <button
          className="boton-principal"
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
        >
          {mostrarFormulario ? "Cerrar" : "Iniciar Sesión"}
        </button>
      </header>

      <main className="contenido-login">
        <h1 className="titulo-bienvenida">Sistema de Gestión de Flores</h1>
        <p className="texto-descripcion">
          Bienvenida/o. La función de esta aplicación es administrar el catálogo de flores de nuestra jardinería: permite crear nuevas flores, consultar sus características y eliminar o editar registros.
        </p>

        {mostrarFormulario && (
          <form className="caja-login" onSubmit={iniciarSesion}>
            <h3 className="subtitulo-azul">Autenticación</h3>
            {error && <p className="mensaje-error">{error}</p>}

            <input
              className="input-campo"
              type="text"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              className="input-campo"
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button className="boton-ingresar" type="submit">
              Ingresar
            </button>
          </form>
        )}
      </main>
    </div>
  );
}

export default Login;