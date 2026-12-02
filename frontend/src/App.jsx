import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./login";
import Inicio from "./inicio";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Tus dos pantallas */}
        <Route path="/" element={<Login />} />
        <Route path="/inicio" element={<Inicio />} />

        {/* Estas dos rutas las reemplazará tu compañero cuando suba su formulario */}
        <Route path="/crear" element={<h2>Aquí va el formulario de Crear (Integrante 4)</h2>} />
        <Route path="/editar/:id" element={<h2>Aquí va el formulario de Editar (Integrante 4)</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;