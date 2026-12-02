import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./login";
import Inicio from "./inicio";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/crear" element={<h2>Formulario Crear</h2>} />
        <Route path="/editar/:id" element={<h2>Formulario Editar</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;