import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./login";
import Inicio from "./inicio";
import CrearFlor from "./CrearFlor";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/crear" element={<CrearFlor />} />
        <Route path="/editar/:id" element={<h2>Formulario Editar</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;