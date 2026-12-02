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
      console.error("Error al obtener las flores:", error);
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
      console.error("Error al eliminar la flor:", error);
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#fce4ec", padding: "20px", fontFamily: "sans-serif" }}>
      {/* Encabezado */}
      <header style={{ backgroundColor: "#b3e5fc", padding: "15px 25px", borderRadius: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0, color: "#ad1457" }}>🌸 Inicio - Gestión de Flores</h2>
        <button
          onClick={() => navigate("/")}
          style={{ backgroundColor: "#f48fb1", color: "white", border: "none", padding: "8px 15px", borderRadius: "8px", cursor: "pointer" }}
        >
          Salir
        </button>
      </header>

      <section style={{ backgroundColor: "white", margin: "20px 0", padding: "20px", borderRadius: "12px", border: "2px solid #f48fb1", textAlign: "center" }}>
        <h3 style={{ marginTop: 0, color: "#ad1457" }}>Crear Nueva Flor</h3>
        <p>Presiona el botón para abrir el formulario de registro.</p>
        <button
          onClick={() => navigate("/crear")}
          style={{ backgroundColor: "#f06292", color: "white", border: "none", padding: "12px 24px", borderRadius: "8px", fontSize: "16px", cursor: "pointer", fontWeight: "bold" }}
        >
          + Ir a Crear Flor
        </button>
      </section>

      {florVer && (
        <div style={{ backgroundColor: "#e1f5fe", margin: "20px 0", padding: "20px", borderRadius: "12px", border: "2px solid #29b6f6" }}>
          <h3 style={{ marginTop: 0, color: "#0277bd" }}>👁️ Características de: {florVer.nombre}</h3>
          <p><strong>ID:</strong> {florVer.id}</p>
          <p><strong>Nombre:</strong> {florVer.nombre}</p>
          <p><strong>Descripción / Características:</strong> {florVer.descripcion || florVer.caracteristicas}</p>
          <button
            onClick={() => setFlorVer(null)}
            style={{ backgroundColor: "#29b6f6", color: "white", border: "none", padding: "8px 15px", borderRadius: "6px", cursor: "pointer" }}
          >
            Cerrar detalle
          </button>
        </div>
      )}

      <section style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", border: "2px solid #81d4fa" }}>
        <h3 style={{ marginTop: 0, color: "#0277bd" }}>Listado de Flores Creadas</h3>

        {flores.length === 0 ? (
          <p style={{ color: "#777" }}>No hay flores registradas todavía.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {flores.map((flor) => (
              <li
                key={flor.id}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", borderBottom: "1px solid #fce4ec" }}
              >
                <span style={{ fontSize: "16px", fontWeight: "bold", color: "#444" }}>
                  🌷 {flor.nombre}
                </span>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => setFlorVer(flor)}
                    style={{ backgroundColor: "#81d4fa", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer" }}
                  >
                    Ver
                  </button>

                  <button
                    onClick={() => navigate(`/editar/${flor.id}`)}
                    style={{ backgroundColor: "#f8bbd0", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer" }}
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => eliminarFlor(flor.id)}
                    style={{ backgroundColor: "#ef5350", color: "white", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer" }}
                  >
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