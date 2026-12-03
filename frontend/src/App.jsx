import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Login from "./login";
import Inicio from "./inicio";
import CrearFlor from "./CrearFlor";
import EditarFlor from "./EditarFlor";
import "./App.css";

function RutaProtegida({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" replace />;
}

function TransicionPagina({ children }) {
  const location = useLocation();
  const [activa, setActiva] = useState(false);

  useEffect(() => {
    setActiva(false);
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setActiva(true);
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname]);

  return (
    <div className={activa ? "pagina-zoom-activa" : "pagina-zoom-oculta"}>
      {children}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <TransicionPagina>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/inicio" element={<RutaProtegida><Inicio /></RutaProtegida>} />
          <Route path="/crear" element={<RutaProtegida><CrearFlor /></RutaProtegida>} />
          <Route path="/editar/:id" element={<RutaProtegida><EditarFlor /></RutaProtegida>} />
        </Routes>
      </TransicionPagina>
    </BrowserRouter>
  );
}

export default App;