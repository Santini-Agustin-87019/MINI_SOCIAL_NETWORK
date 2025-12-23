import { Routes, Route } from "react-router-dom";

import Inicio from "./pages/Inicio.jsx";
import Usuarios from "./pages/Usuarios.jsx";
import Publicaciones from "./pages/Publicaciones.jsx";
import Error404 from "./pages/Error404.jsx";
import EditarPublicacion from "./pages/EditarPublicacion.jsx";

import Navbar from "./components/Navbar.jsx";

function App() {
  return (
    <>
      <Navbar />
      <div className="divBody">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route
            path="/usuarios/:id/publicaciones"
            element={<Publicaciones />}
          />
          <Route
            path="/publicaciones/:id/editar"
            element={<EditarPublicacion />}
          />
          <Route path="*" element={<Error404 />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
