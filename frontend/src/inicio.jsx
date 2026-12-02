import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Inicio() {
  const [flores, setFlores] = useState([]);
  const [florVer, setFlorVer] = useState(null);
  const navigate = useNavigate();

  const cargarFlores = async () => {
    try {
      const respuesta = await fetch("http://localhost:8000/api/flores/");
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
      });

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

  return (
    <div className="pagina-inicio">
      <header className="barra-superior">
        <h2 className="titulo-barra">🌸 Inicio - Gestión de Flores</h2>
        <button className="boton-principal" onClick={() => navigate("/")}>
          Salir
        </button>
      </header>

      <section className="seccion-crear">
        <h3 className="subtitulo-rosa">Crear Nueva Flor</h3>
        <p>Presiona el botón para abrir el formulario de registro.</p>
        <button className="boton-crear" onClick={() => navigate("/crear")}>
          + Ir a Crear Flor
        </button>
      </section>

      {florVer && (
        <div className="caja-detalle">
          <h3 className="subtitulo-azul">Características de: {florVer.nombre}</h3>
          <p><strong>ID:</strong> {florVer.id}</p>
          <p><strong>Nombre:</strong> {florVer.nombre}</p>
          <p><strong>Descripción:</strong> {florVer.descripcion || florVer.caracteristicas}</p>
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
                  <button className="boton-ver" onClick={() => setFlorVer(flor)}>
                    Ver
                  </button>
                  <button className="boton-editar" onClick={() => navigate(`/editar/${flor.id}`)}>
                    Editar
                  </button>
                  <button className="boton-eliminar" onClick={() => eliminarFlor(flor.id)}>
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default Inicio;