import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./assets/logo2.png";
import iconoCerrar from "./assets/cerrar.png";
import avatarGatito from "./assets/gatito.jpg";
import { API_URL, obtenerUrlImagen } from "./api";

function Inicio() {
  const [flores, setFlores] = useState([]);
  const [florVer, setFlorVer] = useState(null);
  const [modoVista, setModoVista] = useState("tarjetas"); 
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
        {/* SECCIÓN CREAR */}
        <section className="seccion-crear">
          <h3 className="titulo-bienvenida titulo-seccion-crear">
            Crear Nueva Flor
          </h3>
          <p className="texto-descripcion texto-seccion">
            Presiona el botón para abrir el formulario de registro de especies.
          </p>
          <button className="boton-crear" onClick={() => navigate("/crear")}>
            + Ir a Crear Flor
          </button>
        </section>

        {/* FICHA DE VER DETALLE */}
        {florVer && (
          <div className="caja-detalle">
            <h3 className="titulo-bienvenida titulo-detalle">
              🌸 Características de: {florVer.nombre}
            </h3>

            <div className="cuerpo-detalle">
              <div className="columna-imagen-detalle">
                {florVer.imagen ? (
                  <img
                    src={obtenerUrlImagen(florVer.imagen)}
                    alt={florVer.nombre}
                    className="imagen-detalle-flor"
                  />
                ) : (
                  <div className="sin-imagen-detalle">
                    <span>🌷</span>
                    <p>Sin imagen registrada</p>
                  </div>
                )}
              </div>

              <div className="info-detalle-grid">
                <div className="dato-detalle">
                  <strong>ID:</strong> <span>#{florVer.id}</span>
                </div>
                <div className="dato-detalle">
                  <strong>Nombre:</strong> <span>{florVer.nombre}</span>
                </div>
                <div className="dato-detalle">
                  <strong>Especie:</strong>{" "}
                  <span>{florVer.especie || "Sin especificar"}</span>
                </div>
                <div className="dato-detalle">
                  <strong>Color:</strong>{" "}
                  <span>{florVer.color || "Sin especificar"}</span>
                </div>
                <div className="dato-detalle">
                  <strong>Stock:</strong>{" "}
                  <span>{florVer.stock ?? "Sin registrar"}</span>
                </div>
                <div className="dato-detalle">
                  <strong>Estado:</strong>{" "}
                  <span>{florVer.estado || "Sin especificar"}</span>
                </div>
                <div className="dato-detalle dato-completo">
                  <strong>Creada:</strong>{" "}
                  <span>{new Date(florVer.creado).toLocaleString("es-CL")}</span>
                </div>
                <div className="dato-detalle dato-completo">
                  <strong>Última actualización:</strong>{" "}
                  <span>
                    {new Date(florVer.actualizado).toLocaleString("es-CL")}
                  </span>
                </div>
              </div>
            </div>

            <div className="pie-detalle">
              <button className="boton-ver" onClick={() => setFlorVer(null)}>
                Cerrar detalle
              </button>
            </div>
          </div>
        )}

        <section className="seccion-listado">
          <div className="encabezado-listado">
            <h3 className="subtitulo-azul">Listado de Flores Creadas</h3>

            <div className="selector-vista">
              <button
                type="button"
                className={`boton-vista ${
                  modoVista === "lista" ? "vista-activa" : ""
                }`}
                onClick={() => setModoVista("lista")}
              >
                ☰ Modo Lista
              </button>
              <button
                type="button"
                className={`boton-vista ${
                  modoVista === "tarjetas" ? "vista-activa" : ""
                }`}
                onClick={() => setModoVista("tarjetas")}
              >
                ❖ Modo Tarjetas
              </button>
            </div>
          </div>

          {error && <p className="mensaje-error">{error}</p>}

          {cargando ? (
            <p className="texto-vacio">Cargando flores...</p>
          ) : flores.length === 0 ? (
            !error && (
              <p className="texto-vacio">No hay flores registradas todavía.</p>
            )
          ) : modoVista === "lista" ? (
            /* VISTA MODO LISTA */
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
          ) : (
            /* VISTA MODO TARJETAS */
            <div className="grid-tarjetas-flores">
              {flores.map((flor) => (
                <div key={flor.id} className="tarjeta-flor">
                  {flor.imagen ? (
                    <img
                      src={obtenerUrlImagen(flor.imagen)}
                      alt={flor.nombre}
                      className="imagen-ficha-deco imagen-tarjeta-flor"
                    />
                  ) : (
                    <div className="sin-imagen-tarjeta">
                      <span>🌸</span>
                      <small>Sin imagen</small>
                    </div>
                  )}

                  <div className="texto-ficha-deco texto-tarjeta-flor">
                    <h4>{flor.nombre}</h4>
                    <p>
                      <strong>Especie:</strong>{" "}
                      {flor.especie || "Sin especificar"}
                    </p>
                    <p>
                      <strong>Color:</strong> {flor.color || "Sin especificar"}
                    </p>
                    <p>
                      <strong>Stock:</strong> {flor.stock ?? 0} ({flor.estado})
                    </p>
                  </div>

                  <div className="grupo-botones botones-tarjeta">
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
                </div>
              ))}
            </div>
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