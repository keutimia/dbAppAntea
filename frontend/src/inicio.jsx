import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./assets/logo2.png";
import iconoCerrar from "./assets/cerrar.png";
import avatarGatito from "./assets/gatito.jpg";
import iconoLupa from "./assets/lupa.png";
import { API_URL, obtenerUrlImagen } from "./api";

function Inicio() {
  const [flores, setFlores] = useState([]);
  const [florVer, setFlorVer] = useState(null);
  const [florAEliminar, setFlorAEliminar] = useState(null);
  const [mostrarModalLogout, setMostrarModalLogout] = useState(false);
  const [modoVista, setModoVista] = useState("tarjetas");
  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [busqueda, setBusqueda] = useState("");
  const [mostrarBurbujaUsuario, setMostrarBurbujaUsuario] = useState(true);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const usuarioActual = localStorage.getItem("usuario") || "Usuario";

  const obtenerEstadoStock = (flor) =>
    Number(flor.stock) > 0 ? "Con stock" : "Sin stock";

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

  const confirmarEliminacion = async () => {
    if (!florAEliminar) return;

    setError("");
    try {
      const respuesta = await fetch(`${API_URL}/flores/${florAEliminar.id}/`, {
        method: "DELETE",
        headers: { Authorization: `Token ${localStorage.getItem("token")}` },
      });

      if (respuesta.status === 401) {
        sesionExpirada();
        return;
      }
      if (respuesta.ok) {
        setFlores(flores.filter((f) => f.id !== florAEliminar.id));
        if (florVer && florVer.id === florAEliminar.id) {
          setFlorVer(null);
        }
        setFlorAEliminar(null);
      } else {
        setError("No se pudo eliminar la flor.");
        setFlorAEliminar(null);
      }
    } catch {
      setError("No se pudo conectar con el backend.");
      setFlorAEliminar(null);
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

  // Filtrar flores en tiempo real según stock y barra de búsqueda
  const floresFiltradas = flores.filter((flor) => {
    const estadoActual = obtenerEstadoStock(flor);
    const cumpleEstado =
      filtroEstado === "todos" || estadoActual === filtroEstado;
    if (!cumpleEstado) return false;

    const termino = busqueda.toLowerCase().trim();
    if (!termino) return true;
    return (
      (flor.nombre && flor.nombre.toLowerCase().includes(termino)) ||
      (flor.especie && flor.especie.toLowerCase().includes(termino)) ||
      (flor.color && flor.color.toLowerCase().includes(termino))
    );
  });

  return (
    <div className="pagina-contenedor">
      <header className="barra-superior">
        <div className="izquierda-barra">
          <h2 className="titulo-barra">
            <img src={logo} alt="Logo Antea" className="icono-logo" />
            ANTEA
          </h2>

          {/* BARRA DE BÚSQUEDA */}
          <div className="barra-busqueda-superior">
            <span
              className="icono-lupa"
              style={{
                WebkitMaskImage: `url(${iconoLupa})`,
                maskImage: `url(${iconoLupa})`,
              }}
            />
            <input
              type="text"
              className="input-busqueda-superior"
              placeholder="Buscar flor, especie o color..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            {busqueda && (
              <button
                type="button"
                className="boton-limpiar-busqueda"
                onClick={() => setBusqueda("")}
                title="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <button
          className="boton-icono-cerrar"
          onClick={() => setMostrarModalLogout(true)}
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

        {/* SECCIÓN LISTADO */}
        <section className="seccion-listado">
          <div className="encabezado-listado">
            <h3 className="subtitulo-azul">Listado de Flores Creadas</h3>

            <div className="controles-listado">
              <div className="filtro-estado">
                <button
                  type="button"
                  className={`boton-filtro ${
                    filtroEstado === "todos" ? "filtro-activo" : ""
                  }`}
                  onClick={() => setFiltroEstado("todos")}
                >
                  Todas
                </button>
                <button
                  type="button"
                  className={`boton-filtro ${
                    filtroEstado === "Con stock" ? "filtro-activo" : ""
                  }`}
                  onClick={() => setFiltroEstado("Con stock")}
                >
                  Con stock
                </button>
                <button
                  type="button"
                  className={`boton-filtro ${
                    filtroEstado === "Sin stock" ? "filtro-activo" : ""
                  }`}
                  onClick={() => setFiltroEstado("Sin stock")}
                >
                  Sin stock
                </button>
              </div>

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
          </div>

          {error && <p className="mensaje-error">{error}</p>}

          {cargando ? (
            <p className="texto-vacio">Cargando flores...</p>
          ) : flores.length === 0 ? (
            !error && (
              <p className="texto-vacio">No hay flores registradas todavía.</p>
            )
          ) : floresFiltradas.length === 0 ? (
            <p className="texto-vacio">
              {busqueda
                ? `No se encontraron flores que coincidan con "${busqueda}".`
                : `No hay flores registradas en estado "${filtroEstado}".`}
            </p>
          ) : modoVista === "lista" ? (
            /* VISTA MODO LISTA */
            <ul className="lista-flores">
              {floresFiltradas.map((flor) => (
                <li key={flor.id} className="item-flor">
                  <div className="info-item-flor">
                    {flor.imagen ? (
                      <img
                        src={obtenerUrlImagen(flor.imagen)}
                        alt={flor.nombre}
                        className="miniatura-lista-flor"
                      />
                    ) : (
                      <div className="sin-miniatura-lista">🌸</div>
                    )}
                    <div className="info-item-lista">
                      <span className="nombre-flor">{flor.nombre}</span>
                      <span
                        className={`badge-estado ${
                          Number(flor.stock) > 0
                            ? "badge-con-stock"
                            : "badge-sin-stock"
                        }`}
                      >
                        {obtenerEstadoStock(flor)} ({flor.stock ?? 0})
                      </span>
                    </div>
                  </div>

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
                      onClick={() => setFlorAEliminar(flor)}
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
              {floresFiltradas.map((flor) => (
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
                      <strong>Stock:</strong> {flor.stock ?? 0}{" "}
                      <span
                        className={`badge-estado ${
                          Number(flor.stock) > 0
                            ? "badge-con-stock"
                            : "badge-sin-stock"
                        }`}
                      >
                        {obtenerEstadoStock(flor)}
                      </span>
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
                      onClick={() => setFlorAEliminar(flor)}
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

      {/* FICHA DE VER DETALLE (MODAL) */}
      {florVer && (
        <div
          className="fondo-modal-cristal"
          onClick={() => setFlorVer(null)}
        >
          <div
            className="caja-detalle animacion-cristal"
            onClick={(e) => e.stopPropagation()}
          >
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
                  <span
                    className={`badge-estado ${
                      Number(florVer.stock) > 0
                        ? "badge-con-stock"
                        : "badge-sin-stock"
                    }`}
                  >
                    {obtenerEstadoStock(florVer)}
                  </span>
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
        </div>
      )}

      {/* VENTANA MODAL PARA ELIMINAR */}
      {florAEliminar && (
        <div
          className="fondo-modal-cristal"
          onClick={() => setFlorAEliminar(null)}
        >
          <div
            className="ventana-modal-cristal animacion-cristal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="titulo-bienvenida titulo-modal">
              Eliminar registro
            </h3>
            <p className="texto-descripcion texto-modal">
              ¿Seguro que quieres eliminar la flor{" "}
              <strong>"{florAEliminar.nombre}"</strong>? Esta acción no se puede
              deshacer.
            </p>
            <div className="botones-modal">
              <button
                type="button"
                className="boton-ver"
                onClick={() => setFlorAEliminar(null)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="boton-eliminar"
                onClick={confirmarEliminacion}
              >
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VENTANA MODAL PARA CERRAR SESIÓN */}
      {mostrarModalLogout && (
        <div
          className="fondo-modal-cristal"
          onClick={() => setMostrarModalLogout(false)}
        >
          <div
            className="ventana-modal-cristal modal-logout animacion-cristal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cuerpo-modal-logout">
              <div className="marco-gatito-modal">
                <img
                  src={avatarGatito}
                  alt={usuarioActual}
                  className="img-gatito-modal"
                />
              </div>

              <div className="contenido-modal-logout">
                <h3 className="titulo-bienvenida titulo-modal">
                  Cerrar sesión
                </h3>
                <p className="texto-descripcion texto-modal">
                  ¿Estás seguro de que deseas cerrar tu sesión y volver a la
                  pantalla de bienvenida?
                </p>
                <div className="botones-modal">
                  <button
                    type="button"
                    className="boton-ver"
                    onClick={() => setMostrarModalLogout(false)}
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    className="boton-eliminar"
                    onClick={cerrarSesion}
                  >
                    Sí, salir
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AVATAR */}
      <div className="contenedor-avatar-esquina">
        {mostrarBurbujaUsuario && (
          <div className="burbuja-usuario animacion-cristal">
            <div className="estado-en-linea">
              <span className="punto-verde"></span>
              <span>En línea</span>
            </div>
            <p className="saludo-usuario">
              Hola, <strong>{usuarioActual}</strong>
            </p>
          </div>
        )}

        <div
          className="avatar-esquina avatar-activo avatar-clicable"
          onClick={() => setMostrarBurbujaUsuario(!mostrarBurbujaUsuario)}
          title="Haz clic para mostrar/ocultar tu usuario"
        >
          <img
            src={avatarGatito}
            alt="Usuario conectado"
            className="imagen-avatar-esquina"
          />
          <span className="punto-avatar-esquina"></span>
        </div>
      </div>

      <footer className="pie-pagina">
        <p className="texto-footer">© 2026 Antea - Jardinería & Cuidado Floral</p>
        <p className="subtexto-footer">Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default Inicio;