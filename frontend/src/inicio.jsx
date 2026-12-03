import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./assets/logo2.png";
import iconoCerrar from "./assets/cerrar.png";
import avatarGatito from "./assets/gatito.jpg";
import { API_URL, obtenerUrlImagen } from "./api";

function Inicio() {
  const [flores, setFlores] = useState([]);
  const [florVer, setFlorVer] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const sesionExpirada = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/", { replace: true });
  };

  useEffect(() => {
    const cargarFlores = async () => {
      try {
        const respuesta = await fetch(`${API_URL}/flores/`, {
          headers: { Authorization: `Token ${localStorage.getItem("token")}` },
        });
        if (respuesta.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("usuario");
          navigate("/", { replace: true });
          return;
        }
        if (respuesta.ok) {
          setFlores(await respuesta.json());
        } else {
          setError("No se pudo cargar el listado de flores.");
        }
      } catch {
        setError("No se pudo conectar con el backend.");
      } finally {
        setCargando(false);
      }
    };

    cargarFlores();
  }, [navigate]);

  const eliminarFlor = async (flor) => {
    const confirmar = window.confirm(
      `¿Seguro que quieres eliminar "${flor.nombre}"? Esta acción no se puede deshacer.`
    );
    if (!confirmar) return;

    setError("");
    try {
      const respuesta = await fetch(`${API_URL}/flores/${flor.id}/`, {
        method: "DELETE",
        headers: { Authorization: `Token ${localStorage.getItem("token")}` },
      });

      if (respuesta.status === 401) {
        sesionExpirada();
        return;
      }
      if (respuesta.ok) {
        setFlores(flores.filter((f) => f.id !== flor.id));
        if (florVer && florVer.id === flor.id) {
          setFlorVer(null);
        }
      } else {
        setError("No se pudo eliminar la flor.");
      }
    } catch {
      setError("No se pudo conectar con el backend.");
    }
  };

  const cerrarSesion = async () => {
    try {
      await fetch(`${API_URL}/logout/`, {
        method: "POST",
        headers: { Authorization: `Token ${localStorage.getItem("token")}` },
      });
    } catch {
      // Si el backend no responde, igual se cierra la sesion en el navegador
    }
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/", { replace: true });
  };

  return (
    <div className="pagina-contenedor">
      <header className="barra-superior">
        <h2 className="titulo-barra">
          <img src={logo} alt="Logo Antea" className="icono-logo" />
          ANTEA
        </h2>
        <button
          className="boton-icono-cerrar"
          onClick={cerrarSesion}
          title="Cerrar Sesión"
        >
          <img
            src={iconoCerrar}
            alt="Cerrar Sesión"
            className="img-icono-cerrar"
          />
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
              {florVer.imagen && (
                <img
                  src={obtenerUrlImagen(florVer.imagen)}
                  alt={florVer.nombre}
                  style={{ width: "100%", maxWidth: "280px", borderRadius: "8px", marginBottom: "12px" }}
                />
              )}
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

          {error && <p className="mensaje-error">{error}</p>}

          {cargando ? (
            <p className="texto-vacio">Cargando flores...</p>
          ) : flores.length === 0 ? (
            !error && <p className="texto-vacio">No hay flores registradas todavía.</p>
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
                      onClick={() => eliminarFlor(flor)}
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
      
      <div className="avatar-esquina avatar-activo" title="Sesión activa">
        <img
          src={avatarGatito}
          alt="Usuario conectado"
          className="imagen-avatar-esquina"
        />
      </div>

      <footer className="pie-pagina">
        <p className="texto-footer">© 2026 Antea - Jardinería & Cuidado Floral</p>
        <p className="subtexto-footer">Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default Inicio;