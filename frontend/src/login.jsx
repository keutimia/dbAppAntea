import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./assets/logo2.png";
import floresLateral from "./assets/tulips2.jpg";
import copihue from "./assets/copihue.jpg";
import lirio from "./assets/lirio.jpg";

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
        localStorage.setItem("token", data.token);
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
        <h2 className="titulo-barra">
          <img src={logo} alt="Logo Antea" className="icono-logo" />
          ANTEA
        </h2>
        <button
          className="boton-principal"
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
        >
          {mostrarFormulario ? "Cerrar" : "Iniciar Sesión"}
        </button>
      </header>

      {!mostrarFormulario ? (
        <main className="contenedor-bienvenida">
          <div className="ficha-decorativa ficha-arriba">
            <img
              src={copihue}
              alt="Copihue"
              className="imagen-ficha-deco"
            />
            <div className="texto-ficha-deco">
              <h4>Copihue</h4>
              <p><strong>Familia:</strong> Philesiaceae</p>
              <p><strong>Luz:</strong> Sombra / Semisombra</p>
              <p><strong>Riego:</strong> Húmedo constante</p>
            </div>
          </div>

          <div className="contenido-login">
            <h1 className="titulo-bienvenida">Catálogo de florería</h1>
            <p className="texto-descripcion">
              Plataforma interna para organizar nuestras variedades de flores.
              Inicia sesión en la parte superior para agregar nuevas especies al
              inventario o consultar la guía de cuidados de nuestras plantas.
            </p>
          </div>

          <div className="ficha-decorativa ficha-abajo">
            <img
              src={lirio}
              alt="Lirio"
              className="imagen-ficha-deco"
            />
            <div className="texto-ficha-deco">
              <h4>Lirio</h4>
              <p><strong>Familia:</strong> Liliaceae</p>
              <p><strong>Luz:</strong> Luz indirecta / Sol suave</p>
              <p><strong>Riego:</strong> 3 veces por semana</p>
            </div>
          </div>
        </main>
      ) : (
        <main className="contenedor-split-login">
          <div className="mitad-izquierda-login">
            <div className="contenido-login">
              <h1 className="titulo-bienvenida">Inicio de sesión</h1>
              <p className="texto-descripcion">
                Ingresa tus credenciales para gestionar el inventario y las
                fichas de nuestras flores.
              </p>

              <form className="caja-login" onSubmit={iniciarSesion}>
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
            </div>
          </div>

          <div className="mitad-derecha-imagen">
            <img
              src={floresLateral}
              alt="Variedades de flores"
              className="imagen-mitad-derecha"
            />
          </div>
        </main>
      )}

      <footer className="pie-pagina">
        <p className="texto-footer">© 2026 Antea - Jardinería & Cuidado Floral</p>
        <p className="subtexto-footer">Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default Login;