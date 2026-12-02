import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const iniciarSesion = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const respuesta = await fetch("http://localhost:8000/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (respuesta.ok) {
        const data = await respuesta.json();
        localStorage.setItem("usuario", data.username || username);
        navigate("/inicio");
      } else {
        setError("Credenciales incorrectas");
      }
    } catch (err) {
      setError("No se pudo conectar con el backend");
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#fce4ec", fontFamily: "sans-serif" }}>
      <header style={{ backgroundColor: "#b3e5fc", padding: "15px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0, color: "#ad1457" }}>🌸 App Jardinería - Flores</h2>
        <button
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
          style={{ backgroundColor: "#f48fb1", color: "white", border: "none", padding: "10px 18px", borderRadius: "20px", cursor: "pointer", fontWeight: "bold" }}
        >
          {mostrarFormulario ? "Cerrar" : "🔐 Iniciar Sesión"}
        </button>
      </header>

      <main style={{ padding: "50px 20px", textAlign: "center" }}>
        <h1 style={{ color: "#880e4f" }}>Sistema de Gestión de Flores</h1>
        <p style={{ maxWidth: "600px", margin: "0 auto 30px", color: "#555", fontSize: "18px" }}>
          Bienvenida/o. La función de esta aplicación es administrar el catálogo de flores de nuestra jardinería: permite crear nuevas flores, consultar sus características y eliminar o editar registros.
        </p>

        {mostrarFormulario && (
          <form
            onSubmit={iniciarSesion}
            style={{ backgroundColor: "white", maxWidth: "320px", margin: "0 auto", padding: "25px", borderRadius: "15px", border: "3px solid #81d4fa", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}
          >
            <h3 style={{ marginTop: 0, color: "#0277bd" }}>Autenticación</h3>
            {error && <p style={{ color: "#d32f2f", fontSize: "14px" }}>{error}</p>}

            <input
              type="text"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{ width: "90%", padding: "10px", marginBottom: "12px", borderRadius: "8px", border: "1px solid #ccc" }}
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: "90%", padding: "10px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #ccc" }}
            />
            <button
              type="submit"
              style={{ width: "100%", backgroundColor: "#4fc3f7", color: "#01579b", border: "none", padding: "10px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}
            >
              Ingresar
            </button>
          </form>
        )}
      </main>
    </div>
  );
}

export default Login;