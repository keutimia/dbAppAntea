import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./assets/logo2.png";

function Inicio() {
  const [flores, setFlores] = useState([]);
  const [florVer, setFlorVer] = useState(null);
  const navigate = useNavigate();

  // Si el token no es valido, se borra la sesion y se vuelve al Login
  const sesionExpirada = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/", { replace: true });
  };

  const cargarFlores = async () => {
    try {
      const respuesta = await fetch("http://localhost:8000/api/flores/", {
        headers: { Authorization: `Token ${localStorage.getItem("token")}` },
      });
      if (respuesta.status === 401) {
        sesionExpirada();
        return;
      }
      if (respuesta.ok) {
        const datos = await respuesta.json();
        setFlores(datos);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarFlores();
  }, []);

  const eliminarFlor = async (id) => {
    try {
      const respuesta = await fetch(`http://localhost:8000/api/flores/${id}/`, {
        method: "DELETE",
        headers: { Authorization: `Token ${localStorage.getItem("token")}` },
      });

      if (respuesta.status === 401) {
        sesionExpirada();
        return;
      }
      if (respuesta.ok) {
        setFlores(flores.filter((f) => f.id !== id));
        if (florVer && florVer.id === id) {
          setFlorVer(null);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/");
  };

  return (
    <div className="pagina-contenedor">
      <header className="barra-superior">
        <h2 className="titulo-barra">
          <img src={logo} alt="Logo Antea" className="icono-logo" />
          ANTEA
        </h2>
        <button className="boton-principal" onClick={cerrarSesion}>
          Salir
        </button>
      </header>

      <main className="contenido-inicio">
        <section className="seccion-crear">
          <h3 className="subtitulo-rosa">Crear Nueva Flor</h3>
          <p className="texto-seccion">
            Presiona el botón para abrir el formulario de registro de especies.
          </p>
          <button className="boton-crear" onClick={() => navigate("/crear")}>
            + Ir a Crear Flor
          </button>
        </section>

        {florVer && (
          <div className="caja-detalle">
            <h3 className="subtitulo-azul">
              🌸 Características de: {florVer.nombre}
            </h3>
            <div className="info-detalle">
              <p><strong>ID:</strong> {florVer.id}</p>
              <p><strong>Nombre:</strong> {florVer.nombre}</p>
              <p><strong>Especie:</strong> {florVer.especie || "Sin especificar"}</p>
              <p><strong>Stock:</strong> {florVer.stock ?? "Sin registrar"}</p>
              <p><strong>Estado:</strong> {florVer.estado || "Sin especificar"}</p>
              <p><strong>Color:</strong> {florVer.color || "Sin especificar"}</p>
              <p>
                <strong>Creada:</strong>{" "}
                {new Date(florVer.creado).toLocaleString("es-CL")}
              </p>
              <p>
                <strong>Última actualización:</strong>{" "}
                {new Date(florVer.actualizado).toLocaleString("es-CL")}
              </p>
            </div>
            <button className="boton-ver" onClick={() => setFlorVer(null)}>
              Cerrar detalle
            </button>
          </div>
        )}

        <section className="seccion-listado">
          <h3 className="subtitulo-azul">Listado de Flores Creadas</h3>

          {flores.length === 0 ? (
            <p className="texto-vacio">No hay flores registradas todavía.</p>
          ) : (
            <ul className="lista-flores">
              {flores.map((flor) => (
                <li key={flor.id} className="item-flor">
                  <span className="nombre-flor">🌷 {flor.nombre}</span>

                  <div className="grupo-botones">
                    <button
                      className="boton-ver"
                      onClick={() => setFlorVer(flor)}
                    >
                      Ver
                    </button>
                    <button
                      className="boton-editar"
                      onClick={() => navigate(`/editar/${flor.id}`)}
                    >
                      Editar
                    </button>
                    <button
                      className="boton-eliminar"
                      onClick={() => eliminarFlor(flor.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="pie-pagina">
        <p className="texto-footer">© 2026 Antea - Jardinería & Cuidado Floral</p>
        <p className="subtexto-footer">Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default Inicio;