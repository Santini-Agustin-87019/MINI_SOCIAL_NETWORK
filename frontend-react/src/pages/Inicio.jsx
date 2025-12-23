import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

/**
 * Página de inicio minimalista y profesional.
 */
function Inicio() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  return (
    <div
      className="min-vh-100 d-flex align-items-center"
      style={{
        backgroundColor: "#f8f9fa",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div
              className={`text-center mb-5 transition-opacity ${
                fadeIn ? "opacity-100" : "opacity-0"
              }`}
              style={{
                transition: "opacity 0.8s ease-in",
                opacity: fadeIn ? 1 : 0,
              }}
            >
              <h1
                className="display-4 fw-light mb-3"
                style={{
                  color: "#2c3e50",
                  letterSpacing: "-0.5px",
                }}
              >
                Mini-Red Social
              </h1>

              <p
                className="lead mb-4"
                style={{
                  color: "#6c757d",
                  fontSize: "1.1rem",
                  fontWeight: "300",
                  maxWidth: "500px",
                  margin: "0 auto",
                }}
              >
                Una plataforma simple para conectar con tu comunidad
              </p>

              <Link
                to="/usuarios"
                className="btn btn-dark btn-lg"
                style={{
                  borderRadius: "2px",
                  padding: "12px 40px",
                  fontWeight: "400",
                  fontSize: "0.95rem",
                  letterSpacing: "0.5px",
                  border: "none",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#495057";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#212529";
                }}
              >
                Explorar Usuarios
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Inicio;
