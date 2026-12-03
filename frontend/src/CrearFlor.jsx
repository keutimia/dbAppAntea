import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "./api";

function CrearFlor() {
  const [nombre, setNombre] = useState("");
  const [especie, setEspecie] = useState("");
  const [stock, setStock] = useState("");
  const [estado, setEstado] = useState("Activo");
  const [color, setColor] = useState("");

  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");
  const [cargando, setCargando] = useState(false);

  const navigate = useNavigate();

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError("");
    setMensajeExito("");

    // Validación básica en el frontend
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
      navigate("/", { replace: true });
      return;
    }

    const nuevaFlor = {
      nombre: nombre.trim(),
      especie: especie.trim() || null,
      stock: Number(stock),
      estado,
      color: color.trim() || null,
    };

    try {
      setCargando(true);
      const respuesta = await fetch(`${API_URL}/flores/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify(nuevaFlor),
      });

      if (respuesta.ok) {
        setMensajeExito("Flor registrada correctamente.");
        setNombre("");
        setEspecie("");
        setStock("");
        setEstado("Activo");
        setColor("");
      } else if (respuesta.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        navigate("/", { replace: true });
      } else {
        const datosError = await respuesta.json().catch(() => ({}));
        const detalle = Object.values(datosError).flat().join(" ");
        setError(detalle || "Error al registrar la flor.");
      }
    } catch {
      setError("No se pudo conectar con el servidor.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="pagina-contenedor">
      <header className="barra-superior">
        <h2 className="titulo-barra">🌱 Registrar Nueva Flor</h2>
        <button className="boton-principal" onClick={() => navigate("/inicio")}>
          Volver
        </button>
      </header>

      <main className="contenido-login">
        <h1 className="titulo-bienvenida">Datos de la Flor</h1>

        <form className="caja-login" onSubmit={manejarEnvio}>
          {error && <p className="mensaje-error">{error}</p>}
          {mensajeExito && <p className="mensaje-exito">{mensajeExito}</p>}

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

          <button
            type="submit"
            className="boton-ingresar"
            disabled={cargando}
          >
            {cargando ? "Guardando..." : "Guardar Flor"}
          </button>
        </form>
      </main>

      <footer className="pie-pagina">
        <p className="texto-footer">© 2026 Antea - Jardinería & Cuidado Floral</p>
        <p className="subtexto-footer">Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default CrearFlor;
