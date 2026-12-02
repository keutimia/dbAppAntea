import { useState } from "react";
import { useNavigate } from "react-router-dom";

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

    if (stock !== "" && Number(stock) < 0) {
      setError("El stock no puede ser un número negativo.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setError("No hay una sesión activa. Por favor, inicia sesión nuevamente.");
      return;
    }

    const nuevaFlor = {
      nombre: nombre.trim(),
      especie: especie.trim() || null,
      stock: stock === "" ? null : Number(stock),
      estado: estado.trim() || "Activo",
      color: color.trim() || null,
    };

    try {
      setCargando(true);
      const respuesta = await fetch("http://localhost:8000/api/flores/", {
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
        setError("Sesión expirada o no autorizada. Vuelve a iniciar sesión.");
      } else {
        const datosError = await respuesta.json();
        const detalle = Object.values(datosError).flat().join(" ");
        setError(detalle || "Error al registrar la flor.");
      }
    } catch (err) {
      setError("No se pudo conectar con el servidor.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="pagina-inicio">
      <header className="barra-superior">
        <h2 className="titulo-barra">🌱 Registrar Nueva Flor</h2>
        <button className="boton-volver" onClick={() => navigate("/inicio")}>
          Volver
        </button>
      </header>

      <main className="contenedor-formulario">
        <form className="caja-formulario" onSubmit={manejarEnvio}>
          <h3 className="titulo-formulario">Datos de la Flor</h3>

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
            <label htmlFor="stock">Stock</label>
            <input
              id="stock"
              className="input-campo"
              type="number"
              min="0"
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

          <div className="acciones-formulario">
            <button
              type="submit"
              className="boton-guardar"
              disabled={cargando}
            >
              {cargando ? "Guardando..." : "Guardar Flor"}
            </button>
            <button
              type="button"
              className="boton-volver"
              onClick={() => navigate("/inicio")}
            >
              Volver
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default CrearFlor;