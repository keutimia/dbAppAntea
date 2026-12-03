import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./assets/logo2.png";
import { API_URL } from "./api";

function CrearFlor() {
  const [nombre, setNombre] = useState("");
  const [especie, setEspecie] = useState("");
  const [stock, setStock] = useState("");
  const [estado, setEstado] = useState("Sin stock");
  const [color, setColor] = useState("");
  const [imagen, setImagen] = useState(null);
  const [preview, setPreview] = useState(null);

  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");
  const [cargando, setCargando] = useState(false);

  const navigate = useNavigate();

  const manejarCambioStock = (e) => {
    const valor = e.target.value;
    setStock(valor);
    if (valor !== "" && Number(valor) > 0) {
      setEstado("Con stock");
    } else {
      setEstado("Sin stock");
    }
  };

  const manejarImagen = (e) => {
    const archivo = e.target.files[0];
    if (archivo) {
      setImagen(archivo);
      setPreview(URL.createObjectURL(archivo));
    } else {
      setImagen(null);
      setPreview(null);
    }
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError("");
    setMensajeExito("");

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

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/", { replace: true });
      return;
    }

    const estadoFinal = Number(stock) > 0 ? "Con stock" : "Sin stock";

    const formData = new FormData();
    formData.append("nombre", nombre.trim());
    if (especie.trim()) formData.append("especie", especie.trim());
    formData.append("stock", Number(stock));
    formData.append("estado", estadoFinal);
    if (color.trim()) formData.append("color", color.trim());
    if (imagen) formData.append("imagen", imagen);

    try {
      setCargando(true);
      const respuesta = await fetch(`${API_URL}/flores/`, {
        method: "POST",
        headers: {
          Authorization: `Token ${token}`,
        },
        body: formData,
      });

      if (respuesta.ok) {
        setMensajeExito("Flor registrada correctamente.");
        setNombre("");
        setEspecie("");
        setStock("");
        setEstado("Sin stock");
        setColor("");
        setImagen(null);
        setPreview(null);
        e.target.reset();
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
        <h2 className="titulo-barra">
          <img src={logo} alt="Logo Antea" className="icono-logo" />
          Registrar Nueva Flor
        </h2>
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
              onChange={manejarCambioStock}
            />
          </div>

          <div className="campo-formulario">
            <label htmlFor="estado">Estado (automático)</label>
            <input
              id="estado"
              className="input-campo"
              type="text"
              value={estado}
              readOnly
              style={{ backgroundColor: "#f3f4f6", cursor: "not-allowed" }}
            />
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

          <div className="campo-formulario">
            <label htmlFor="imagen">Imagen de la flor</label>
            <input
              id="imagen"
              className="input-campo"
              type="file"
              accept="image/*"
              onChange={manejarImagen}
            />
            {preview && (
              <img
                src={preview}
                alt="Vista previa"
                style={{ width: "100%", maxHeight: "180px", objectFit: "cover", borderRadius: "8px", marginTop: "8px" }}
              />
            )}
          </div>

          <button type="submit" className="boton-ingresar" disabled={cargando}>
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