import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import logo from "./assets/logo2.png";
import { API_URL } from "./api";

function EditarFlor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [especie, setEspecie] = useState("");
  const [stock, setStock] = useState("");
  const [estado, setEstado] = useState("Activo");
  const [color, setColor] = useState("");

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  // Si no hay sesion o el token no es valido, se vuelve al Login
  const volverAlLogin = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/", { replace: true });
  };

  useEffect(() => {
    const cargarFlor = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/", { replace: true });
        return;
      }

      try {
        const respuesta = await fetch(`${API_URL}/flores/${id}/`, {
          headers: { Authorization: `Token ${token}` },
        });

        if (respuesta.ok) {
          const data = await respuesta.json();
          setNombre(data.nombre || "");
          setEspecie(data.especie || "");
          // Si la flor no tiene stock registrado, el campo queda vacío para que se complete
          setStock(data.stock ?? "");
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
      } catch {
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

    if (stock === "") {
      setError("El stock es obligatorio.");
      return;
    }

    if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
      setError("El stock debe ser un número entero mayor o igual a 0.");
      return;
    }

    if (estado === "Sin stock" && Number(stock) > 0) {
      setError('Una flor con stock mayor a 0 no puede tener estado "Sin stock".');
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      volverAlLogin();
      return;
    }

    try {
      setGuardando(true);
      const respuesta = await fetch(`${API_URL}/flores/${id}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          nombre: nombre.trim(),
          especie: especie.trim() || null,
          stock: Number(stock),
          estado,
          color: color.trim() || null,
        }),
      });

      if (respuesta.ok) {
        setExito("Flor actualizada correctamente.");
      } else if (respuesta.status === 401) {
        volverAlLogin();
      } else {
        // Muestra los mensajes de validación que envía el backend
        const data = await respuesta.json().catch(() => ({}));
        const detalle = Object.values(data).flat().join(" ");
        setError(detalle || "No se pudo actualizar la flor.");
      }
    } catch {
      setError("No se pudo conectar con el backend.");
    } finally {
      setGuardando(false);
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

            <div className="campo-formulario">
              <label htmlFor="nombre">Nombre *</label>
              <input
                id="nombre"
                className="input-campo"
                type="text"
                placeholder="Ej: Rosa Roja"
                maxLength={100}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>

            <div className="campo-formulario">
              <label htmlFor="especie">Especie</label>
              <input
                id="especie"
                className="input-campo"
                type="text"
                placeholder="Ej: Rosa gallica"
                maxLength={100}
                value={especie}
                onChange={(e) => setEspecie(e.target.value)}
              />
            </div>

            <div className="campo-formulario">
              <label htmlFor="stock">Stock *</label>
              <input
                id="stock"
                className="input-campo"
                type="number"
                min="0"
                step="1"
                placeholder="Ej: 15"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
              />
            </div>

            <div className="campo-formulario">
              <label htmlFor="estado">Estado</label>
              <select
                id="estado"
                className="input-campo"
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
              >
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
                <option value="Sin stock">Sin stock</option>
              </select>
            </div>

            <div className="campo-formulario">
              <label htmlFor="color">Color</label>
              <input
                id="color"
                className="input-campo"
                type="text"
                placeholder="Ej: Rojo"
                maxLength={100}
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
            </div>

            <button className="boton-ingresar" type="submit" disabled={guardando}>
              {guardando ? "Guardando..." : "Guardar Cambios"}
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
