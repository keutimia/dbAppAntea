import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import logo from "./assets/logo2.png";

function EditarFlor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [especie, setEspecie] = useState("");
  const [stock, setStock] = useState(0);
  const [estado, setEstado] = useState("Activo");
  const [color, setColor] = useState("");

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  useEffect(() => {
    const cargarFlor = async () => {
      setError("");
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/", { replace: true });
        return;
      }

      try {
        const respuesta = await fetch(`http://localhost:8000/api/flores/${id}/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
        });

        if (respuesta.ok) {
          const data = await respuesta.json();
          setNombre(data.nombre || "");
          setEspecie(data.especie || "");
          setStock(data.stock ?? 0);
          setEstado(data.estado || "Activo");
          setColor(data.color || "");
        } else if (respuesta.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("usuario");
          navigate("/", { replace: true });
        } else if (respuesta.status === 404) {
          setError("No se encontró la flor solicitada.");
        } else {
          setError("Error al cargar los datos de la flor.");
        }
      } catch (err) {
        setError("No se pudo conectar con el backend.");
      } finally {
        setCargando(false);
      }
    };

    cargarFlor();
  }, [id, navigate]);

  const actualizarFlor = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (!nombre.trim()) {
      setError("El nombre de la flor es obligatorio.");
      return;
    }

    if (Number(stock) < 0) {
      setError("El stock no puede ser negativo.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/", { replace: true });
      return;
    }

    try {
      const respuesta = await fetch(`http://localhost:8000/api/flores/${id}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          nombre: nombre.trim(),
          especie: especie.trim(),
          stock: Number(stock),
          estado,
          color: color.trim(),
        }),
      });

      if (respuesta.ok) {
        setExito("Flor actualizada correctamente.");
      } else if (respuesta.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        navigate("/", { replace: true });
      } else {
        const data = await respuesta.json().catch(() => ({}));
        setError(data.detail || "No se pudo actualizar la flor.");
      }
    } catch (err) {
      setError("No se pudo conectar con el backend.");
    }
  };

  return (
    <div className="pagina-contenedor">
      <header className="barra-superior">
        <h2 className="titulo-barra">
          <img src={logo} alt="Logo Antea" className="icono-logo" />
          Editar Flor
        </h2>
        <button className="boton-principal" onClick={() => navigate("/inicio")}>
          Volver
        </button>
      </header>

      <main className="contenido-login">
        <h1 className="titulo-bienvenida">Modificar registro</h1>

        {cargando ? (
          <p className="texto-descripcion">Cargando datos de la flor...</p>
        ) : (
          <form className="caja-login" onSubmit={actualizarFlor}>
            {error && <p className="mensaje-error">{error}</p>}
            {exito && <p className="mensaje-exito">{exito}</p>}

            <input
              className="input-campo"
              type="text"
              placeholder="Nombre (obligatorio)"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />

            <input
              className="input-campo"
              type="text"
              placeholder="Especie"
              value={especie}
              onChange={(e) => setEspecie(e.target.value)}
            />

            <input
              className="input-campo"
              type="number"
              min="0"
              placeholder="Stock"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />

            <select
              className="input-campo"
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
            >
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
              <option value="Sin stock">Sin stock</option>
            </select>

            <input
              className="input-campo"
              type="text"
              placeholder="Color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />

            <button className="boton-ingresar" type="submit">
              Guardar Cambios
            </button>
          </form>
        )}
      </main>

      <footer className="pie-pagina">
        <p className="texto-footer">© 2026 Antea - Jardinería & Cuidado Floral</p>
        <p className="subtexto-footer">Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default EditarFlor;