import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiClient from "../services/api";
import Cargando from "../components/Cargando";

function Publicaciones() {
  // --- Estados ---
  const [publicaciones, setPublicaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // 2. Nuevo estado para el filtro local controlado
  const [filtroTitulo, setFiltroTitulo] = useState("");

  // --- Hooks ---
  // Obtenemos el {id} de la URL /usuarios/:id/publicaciones
  const { id } = useParams();
  const navigate = useNavigate();

  // 4. useEffect para cargar los datos
  useEffect(() => {
    // Si no hay ID, no hacemos nada
    if (!id) return;

    const cargarPublicaciones = async () => {
      try {
        setCargando(true);
        setError(null);

        // 5. Usamos el 'id' para construir la URL de la API
        const response = await apiClient.get(`/usuarios/${id}/publicaciones`);
        setPublicaciones(response.data);
      } catch (err) {
        console.error("Error al cargar publicaciones:", err);
        setError("Error al cargar las publicaciones. Intenta nuevamente.");
      } finally {
        setCargando(false);
      }
    };

    cargarPublicaciones();
  }, [id]);

  // --- Lógica de Filtro Local ---
  // Filtramos las publicaciones ANTES de renderizar
  const publicacionesFiltradas = publicaciones.filter((pub) =>
    pub.titulo.toLowerCase().includes(filtroTitulo.toLowerCase())
  );

  // --- Lógica de Renderizado ---
  if (cargando) {
    return <Cargando />;
  }

  if (error) {
    // [cite: 180]
    return (
      <div className="container mt-4">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  // --- Renderizado Exitoso ---
  return (
    <div className="container mt-4">
      {/* Header con estilo mejorado */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex align-items-center mb-3">
            <i
              className="fas fa-newspaper text-primary me-3"
              style={{ fontSize: "2rem" }}
            ></i>
            <div>
              <h2 className="mb-0 text-primary">Publicaciones del Usuario</h2>
              <small className="text-muted">ID: {id}</small>
            </div>
          </div>

          {/* Barra de búsqueda mejorada */}
          <div className="row">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text bg-primary text-white">
                  <i className="fas fa-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar publicaciones por título..."
                  value={filtroTitulo}
                  onChange={(e) => setFiltroTitulo(e.target.value)}
                  style={{ borderLeft: "none" }}
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="text-md-end mt-2 mt-md-0">
                <span className="badge bg-info">
                  {publicacionesFiltradas.length} publicacion(es) encontrada(s)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid de publicaciones mejorado */}
      {publicacionesFiltradas.length > 0 ? (
        <div className="row g-4">
          {publicacionesFiltradas.map((pub) => (
            <div key={pub.id} className="col-lg-6 col-xl-4">
              <div
                className="card h-100 shadow-sm border-0"
                style={{ transition: "all 0.3s ease" }}
              >
                <div className="card-body d-flex flex-column">
                  {/* Header de la publicación */}
                  <div className="d-flex align-items-start mb-3">
                    <div
                      className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: "40px",
                        height: "40px",
                        fontSize: "16px",
                      }}
                    >
                      <i className="fas fa-file-alt"></i>
                    </div>
                    <div className="flex-grow-1">
                      <h5
                        className="card-title text-primary mb-1"
                        style={{ lineHeight: "1.3" }}
                      >
                        {pub.titulo}
                      </h5>
                      <small className="text-muted">
                        <i className="fas fa-calendar-alt me-1"></i>
                        Publicación #{pub.id}
                      </small>
                    </div>
                  </div>

                  {/* Contenido de la publicación */}
                  <div className="flex-grow-1">
                    <p
                      className="card-text text-muted"
                      style={{ lineHeight: "1.5" }}
                    >
                      {pub.cuerpo.length > 150
                        ? `${pub.cuerpo.substring(0, 150)}...`
                        : pub.cuerpo}
                    </p>
                  </div>

                  {/* Footer de la card */}
                  <div className="mt-3 pt-2 border-top">
                    <div className="d-flex justify-content-between align-items-center gap-2">
                      <button
                        className="btn btn-outline-primary btn-sm flex-grow-1"
                        style={{ borderRadius: "15px" }}
                        onClick={() => navigate(`/editar`)}
                      >
                        <i className="fas fa-eye me-1"></i>
                        Ver
                      </button>
                      <button
                        className="btn btn-outline-warning btn-sm flex-grow-1"
                        style={{ borderRadius: "15px" }}
                        onClick={() =>
                          navigate(`/publicaciones/${pub.id}/editar`)
                        }
                      >
                        <i className="fas fa-edit me-1"></i>
                        Editar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5">
          <div className="mb-4">
            <i
              className="fas fa-newspaper text-muted"
              style={{ fontSize: "4rem" }}
            ></i>
          </div>
          <h4 className="text-muted mb-3">
            {filtroTitulo
              ? "No se encontraron publicaciones"
              : "Sin publicaciones"}
          </h4>
          <p className="text-muted">
            {filtroTitulo
              ? `No hay publicaciones que coincidan con "${filtroTitulo}"`
              : "Este usuario aún no tiene publicaciones publicadas."}
          </p>
          {filtroTitulo && (
            <button
              className="btn btn-outline-secondary"
              onClick={() => setFiltroTitulo("")}
            >
              <i className="fas fa-times me-2"></i>
              Limpiar filtro
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default Publicaciones;
