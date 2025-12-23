import React, { useEffect, useState } from "react";
import api from "../services/api";
import Cargando from "../components/Cargando";
import UsuarioCard from "../components/UsuarioCard";

function Usuarios() {
  // 1. Guardar lista de usuarios
  // Esta es la variable de estado donde guardaremos los usuarios
  const [usuarios, setUsuarios] = useState([]);

  // 2. Manejar la carga (UX)
  // Esta variable de estado nos ayudará a mostrar un indicador de carga mientras se obtienen los datos
  const [cargando, setCargando] = useState(true);

  // 3. Manejar errores
  // Esta variable de estado nos permitirá manejar y mostrar errores en caso de que la solicitud falle
  const [error, setError] = useState(null);

  const [busqueda, setBusqueda] = useState("");

  // Cargar usuarios desde la API
  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        setCargando(true);
        setError(null);

        const response = await api.get("/usuarios");

        const usuariosArray = Array.isArray(response.data.usuarios)
          ? response.data.usuarios
          : [];
        console.log("Usuarios obtenidos:", usuariosArray);
        setUsuarios(usuariosArray);
      } catch (err) {
        console.error("Error al cargar usuarios:", err);
        setError("Error al cargar los usuarios. Intenta nuevamente.");
      } finally {
        setCargando(false);
      }
    };

    cargarUsuarios();
  }, []);

  const terminoBusqueda = busqueda.toLowerCase(); // Búsqueda case-insensitive

  const usuariosFiltrados = usuarios.filter((usuario) => {
    return (
      usuario.nombre.toLowerCase().includes(terminoBusqueda) ||
      usuario.correo.toLowerCase().includes(terminoBusqueda) ||
      usuario.ciudad.toLowerCase().includes(terminoBusqueda)
    );
  });

  if (cargando) {
    return <Cargando />;
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Lista de Usuarios</h2>

      {/* Input de Búsqueda (Consigna 1) */}
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar por nombre, correo o ciudad..." // [cite: 246]
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {usuarios.length > 0 ? (
        // Si hay usuarios cargados, mostramos la sección de filtro
        <>
          {/* Contador de resultados (Consigna 1)  */}
          <p className="text-muted mb-3">
            Mostrando {usuariosFiltrados.length} de {usuarios.length} usuarios
          </p>

          {/* Mostramos los usuarios filtrados o un mensaje de "no encontrados" */}
          {usuariosFiltrados.length > 0 ? (
            <div className="row g-3">
              {usuariosFiltrados.map((usuario) => (
                <div key={usuario.id} className="col-lg-6 col-xl-4">
                  <UsuarioCard usuario={usuario} />
                </div>
              ))}
            </div>
          ) : (
            // Estado: No se encontraron usuarios (con filtro) [cite: 245, 250]
            <div className="alert alert-warning text-center">
              No se encontraron usuarios que coincidan con su búsqueda.
            </div>
          )}
        </>
      ) : (
        // Estado: No hay usuarios registrados (lista vacía)
        <div className="alert alert-info text-center">
          No hay usuarios registrados en la plataforma.
        </div>
      )}
    </div>
  );
}

export default Usuarios;
