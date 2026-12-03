import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./assets/logo2.png";
import avatarGatito from "./assets/gatito.jpg";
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
  const [mostrarBurbujaUsuario, setMostrarBurbujaUsuario] = useState(true);
  const [mostrarModalSalir, setMostrarModalSalir] = useState(false);

  const navigate = useNavigate();
  const usuarioActual = localStorage.getItem("usuario") || "Usuario";

  const hayCambios =
    nombre.trim() !== "" ||
    especie.trim() !== "" ||
    stock !== "" ||
    color.trim() !== "" ||
    imagen !== null;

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

  const guardarRegistro = async (volverDespues = false) => {
    setError("");
    setMensajeExito("");

    if (!nombre.trim()) {
      setError("El nombre de la flor es obligatorio.");
      setMostrarModalSalir(false);
      return;
    }

    if (stock === "") {
      setError("El stock es obligatorio.");
      setMostrarModalSalir(false);
      return;
    }

    if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
      setError("El stock debe ser un número entero mayor o igual a 0.");
      setMostrarModalSalir(false);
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
        if (volverDespues) {
          navigate("/inicio");
          return;
        }
        setMensajeExito("Flor registrada correctamente.");
        setNombre("");
        setEspecie("");
        setStock("");
        setEstado("Sin stock");
        setColor("");
        setImagen(null);
        setPreview(null);
      } else if (respuesta.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        navigate("/", { replace: true });
      } else {
        const datosError = await respuesta.json().catch(() => ({}));
        const detalle = Object.values(datosError).flat().join(" ");
        setError(detalle || "Error al registrar la flor.");
        setMostrarModalSalir(false);
      }
    } catch {
      setError("No se pudo conectar con el servidor.");
      setMostrarModalSalir(false);
    } finally {
      setCargando(false);
    }
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    guardarRegistro(false);
  };

  const intentarVolver = () => {
    if (hayCambios) {
      setMostrarModalSalir(true);
    } else {
      navigate("/inicio");
    }
  };

  return (
    <div className="pagina-contenedor">
      <header className="barra-superior">
        <h2 className="titulo-barra">
          <img src={logo} alt="Logo Antea" className="icono-logo" />
          ANTEA
        </h2>
        <button className="boton-principal" onClick={intentarVolver}>
          Volver
        </button>
      </header>

      <main className="contenido-login">
        <h1 className="titulo-bienvenida">Datos de la Flor</h1>
        <p className="texto-descripcion">
          Completa los campos del formulario para registrar una nueva especie en
          el catálogo.
        </p>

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
            <label htmlFor="estado">Estado</label>
            <input
              id="estado"
              className="input-campo input-solo-lectura"
              type="text"
              value={estado}
              readOnly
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
                className="imagen-preview-flor"
              />
            )}
          </div>

          <button type="submit" className="boton-ingresar" disabled={cargando}>
            {cargando ? "Guardando..." : "Guardar Flor"}
          </button>
        </form>
      </main>

      {mostrarModalSalir && (
        <div
          className="fondo-modal-cristal"
          onClick={() => setMostrarModalSalir(false)}
        >
          <div
            className="ventana-modal-cristal animacion-cristal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="titulo-bienvenida titulo-modal">
              Cambios sin guardar
            </h3>
            <p className="texto-descripcion texto-modal">
              Tienes datos sin guardar en el formulario. ¿Deseas guardar los
              cambios antes de volver al inicio?
            </p>
            <div className="botones-modal">
              <button
                type="button"
                className="boton-ver"
                onClick={() => guardarRegistro(true)}
                disabled={cargando}
              >
                Confirmar
              </button>
              <button
                type="button"
                className="boton-eliminar"
                onClick={() => navigate("/inicio")}
              >
                Descartar
              </button>
              <button
                type="button"
                className="boton-editar"
                onClick={() => setMostrarModalSalir(false)}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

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

export default CrearFlor;