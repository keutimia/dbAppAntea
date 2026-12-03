import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import logo from "./assets/logo2.png";
import { API_URL, obtenerUrlImagen } from "./api";

function EditarFlor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [especie, setEspecie] = useState("");
  const [stock, setStock] = useState("");
  const [estado, setEstado] = useState("Sin stock");
  const [color, setColor] = useState("");
  const [imagenActual, setImagenActual] = useState(null);
  const [nuevaImagen, setNuevaImagen] = useState(null);
  const [preview, setPreview] = useState(null);

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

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
          const stockInicial = data.stock ?? "";
          setNombre(data.nombre || "");
          setEspecie(data.especie || "");
          setStock(stockInicial);
          setEstado(Number(stockInicial) > 0 ? "Con stock" : "Sin stock");
          setColor(data.color || "");
          setImagenActual(data.imagen || null);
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

  const manejarCambioStock = (e) => {
    const valor = e.target.value;
    setStock(valor);
    if (valor !== "" && Number(valor) > 0) {
      setEstado("Con stock");
    } else {
      setEstado("Sin stock");
    }
  };

  const manejarNuevaImagen = (e) => {
    const archivo = e.target.files[0];
    if (archivo) {
      setNuevaImagen(archivo);
      setPreview(URL.createObjectURL(archivo));
    } else {
      setNuevaImagen(null);
      setPreview(null);
    }
  };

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

    const token = localStorage.getItem("token");
    if (!token) {
      volverAlLogin();
      return;
    }

    const estadoFinal = Number(stock) > 0 ? "Con stock" : "Sin stock";

    const formData = new FormData();
    formData.append("nombre", nombre.trim());
    formData.append("especie", especie.trim());
    formData.append("stock", Number(stock));
    formData.append("estado", estadoFinal);
    formData.append("color", color.trim());
    if (nuevaImagen) {
      formData.append("imagen", nuevaImagen);
    }

    try {
      setGuardando(true);
      const respuesta = await fetch(`${API_URL}/flores/${id}/`, {
        method: "PATCH",
        headers: {
          Authorization: `Token ${token}`,
        },
        body: formData,
      });

      if (respuesta.ok) {
        const data = await respuesta.json();
        setImagenActual(data.imagen || null);
        setNuevaImagen(null);
        setPreview(null);
        setExito("Flor actualizada correctamente.");
      } else if (respuesta.status === 401) {
        volverAlLogin();
      } else {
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
              <label htmlFor="imagen">Cambiar imagen</label>
              {(preview || imagenActual) && (
                <img
                  src={preview || obtenerUrlImagen(imagenActual)}
                  alt={nombre}
                  style={{ width: "100%", maxHeight: "180px", objectFit: "cover", borderRadius: "8px", marginBottom: "8px" }}
                />
              )}
              <input
                id="imagen"
                className="input-campo"
                type="file"
                accept="image/*"
                onChange={manejarNuevaImagen}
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