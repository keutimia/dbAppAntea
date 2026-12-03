import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./login";
import Inicio from "./inicio";
import CrearFlor from "./CrearFlor";
import EditarFlor from "./EditarFlor";
import "./App.css";

// Solo deja pasar si hay un token guardado; si no, redirige al Login
function RutaProtegida({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/inicio" element={<RutaProtegida><Inicio /></RutaProtegida>} />
        <Route path="/crear" element={<RutaProtegida><CrearFlor /></RutaProtegida>} />
        <Route path="/editar/:id" element={<RutaProtegida><EditarFlor /></RutaProtegida>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;