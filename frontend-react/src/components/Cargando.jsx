import React from "react";

function Cargando() {
  return (
    // Contenedor para centrar todo
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "50vh", // Ocupa un buen espacio vertical
        padding: "2rem 0",
      }}
    >
      {/* El Spinner de Bootstrap */}
      <div
        className="spinner-border text-primary"
        style={{ width: "3rem", height: "3rem" }} // Hacemos el spinner más grande
        role="status"
      >
        <span className="visually-hidden">Cargando...</span>
      </div>

      {/* Texto opcional al lado del spinner */}
      <p className="ms-3 fs-4 mb-0">Cargando datos...</p>
    </div>
  );
}

export default Cargando;
