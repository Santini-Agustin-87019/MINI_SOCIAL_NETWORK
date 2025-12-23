import { useNavigate } from "react-router-dom";

function UsuarioCard({ usuario }) {
  const navigate = useNavigate();

  const handleVerPublicaciones = () => {
    navigate(`/usuarios/${usuario.id}/publicaciones`);
  };

  return (
    <div
      className="card h-100 shadow-sm border-0"
      style={{ transition: "all 0.3s ease" }}
    >
      <div className="card-body d-flex flex-column">
        {/* Avatar circular */}
        <div className="text-center mb-3">
          <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto"
            style={{
              width: "60px",
              height: "60px",
              fontSize: "24px",
              fontWeight: "bold",
            }}
          >
            {usuario.nombre ? usuario.nombre.charAt(0).toUpperCase() : "U"}
          </div>
        </div>

        {/* Nombre del usuario */}
        <h5 className="card-title text-center text-primary mb-3 fw-bold">
          {usuario.nombre || "Sin nombre"}
        </h5>

        {/* Información del usuario */}
        <div className="flex-grow-1">
          <div className="d-flex align-items-center mb-2">
            <i className="fas fa-envelope text-muted me-2"></i>
            <span className="text-muted small">
              {usuario.correo || "Sin email"}
            </span>
          </div>

          <div className="d-flex align-items-center">
            <i className="fas fa-map-marker-alt text-muted me-2"></i>
            <span className="text-muted small">
              {usuario.ciudad || "Sin ciudad"}
            </span>
          </div>
        </div>

        {/* Botón Ver Publicaciones */}
        <div className="mt-3">
          <button
            className="btn btn-primary btn-sm w-100"
            style={{ borderRadius: "20px" }}
            onClick={() => {
              // Aquí puedes agregar la navegación a las publicaciones del usuario
              handleVerPublicaciones();
            }}
          >
            <i className="fas fa-newspaper me-2"></i>
            Ver Publicaciones
          </button>
        </div>
      </div>
    </div>
  );
}

export default UsuarioCard;
