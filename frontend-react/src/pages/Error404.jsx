import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Error404() {
  const [astronautStyle, setAstronautStyle] = useState({
    transform: "translateY(0px)",
  });
  const [clickCount, setClickCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  // Animación flotante del astronauta
  useEffect(() => {
    const interval = setInterval(() => {
      setAstronautStyle((prev) => ({
        transform:
          prev.transform === "translateY(0px)"
            ? "translateY(-20px) rotate(5deg)"
            : "translateY(0px) rotate(-5deg)",
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Easter egg al hacer clic en el astronauta
  const handleAstronautClick = () => {
    setClickCount((prev) => prev + 1);
    if (clickCount >= 4) {
      setShowEasterEgg(true);
      setTimeout(() => setShowEasterEgg(false), 3000);
      setClickCount(0);
    }
  };

  const motivationalPhrases = [
    "¡No te preocupes, los exploradores a veces se pierden! 🚀",
    "Esta página está en una galaxia muy, muy lejana... 🌌",
    "Houston, tenemos un problema... de navegación 🛰️",
    "¡Parece que tomaste la salida equivocada en la autopista cósmica! 🛸",
  ];

  const [currentPhrase] = useState(
    motivationalPhrases[Math.floor(Math.random() * motivationalPhrases.length)]
  );

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Estrellas de fondo */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `
          radial-gradient(2px 2px at 20px 30px, #eee, transparent),
          radial-gradient(2px 2px at 40px 70px, #fff, transparent),
          radial-gradient(1px 1px at 90px 40px, #eee, transparent),
          radial-gradient(1px 1px at 130px 80px, #fff, transparent),
          radial-gradient(2px 2px at 160px 30px, #ddd, transparent)
        `,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 100px",
          animation: "twinkle 4s ease-in-out infinite alternate",
        }}
      />

      <div className="container text-center position-relative">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Astronauta flotante */}
            <div
              className="mb-4"
              style={{
                ...astronautStyle,
                transition: "all 2s ease-in-out",
                cursor: "pointer",
                fontSize: "8rem",
              }}
              onClick={handleAstronautClick}
              title="¡Haz clic varias veces! 🚀"
            >
              🧑‍🚀
            </div>

            {/* Número 404 animado */}
            <h1
              className="display-1 fw-bold text-white mb-4"
              style={{
                fontSize: "8rem",
                textShadow: "0 0 30px rgba(255,255,255,0.5)",
                animation: "glow 2s ease-in-out infinite alternate",
              }}
            >
              4<span style={{ color: "#ff6b6b" }}>0</span>4
            </h1>

            {/* Mensaje principal */}
            <h2
              className="text-white mb-4"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
            >
              ¡Ups! Te perdiste en el espacio
            </h2>

            {/* Frase motivacional aleatoria */}
            <div
              className="alert alert-light shadow-lg mb-4"
              style={{
                borderRadius: "25px",
                border: "none",
                backgroundColor: "rgba(255,255,255,0.9)",
              }}
            >
              <p className="mb-0 fw-bold text-primary">{currentPhrase}</p>
            </div>

            {/* Botones de navegación */}
            <div className="d-flex flex-column flex-md-row gap-3 justify-content-center mb-4">
              <Link
                to="/"
                className="btn btn-light btn-lg shadow-lg"
                style={{
                  borderRadius: "25px",
                  padding: "12px 30px",
                  border: "none",
                  fontWeight: "bold",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
              >
                <i className="fas fa-home me-2"></i>
                Regresar a Casa 🏠
              </Link>

              <button
                className="btn btn-outline-light btn-lg"
                style={{
                  borderRadius: "25px",
                  padding: "12px 30px",
                  fontWeight: "bold",
                  transition: "all 0.3s ease",
                }}
                onClick={() => window.history.back()}
                onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
              >
                <i className="fas fa-arrow-left me-2"></i>
                Volver Atrás 🔙
              </button>
            </div>

            {/* Contador de clics del astronauta */}
            {clickCount > 0 && (
              <div className="text-white-50 small">
                🚀 Clics: {clickCount}/5 para sorpresa espacial
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Easter Egg */}
      {showEasterEgg && (
        <div
          className="position-fixed top-50 start-50 translate-middle text-center"
          style={{
            zIndex: 1000,
            animation: "bounce 0.5s ease-in-out",
          }}
        >
          <div className="bg-warning p-4 rounded-circle shadow-lg">
            <h1 style={{ fontSize: "3rem" }}>🎉</h1>
            <div className="text-dark fw-bold">¡Encontraste el Easter Egg!</div>
            <div className="text-dark">
              ¡Eres un verdadero explorador espacial! 🌟
            </div>
          </div>
        </div>
      )}

      {/* Estilos CSS en línea para animaciones */}
      <style jsx>{`
        @keyframes glow {
          from {
            text-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
          }
          to {
            text-shadow: 0 0 30px rgba(255, 255, 255, 0.8),
              0 0 40px rgba(102, 126, 234, 0.5);
          }
        }

        @keyframes twinkle {
          from {
            opacity: 0.5;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes bounce {
          0%,
          20%,
          60%,
          100% {
            transform: translateY(0) translateX(-50%);
          }
          40% {
            transform: translateY(-20px) translateX(-50%);
          }
          80% {
            transform: translateY(-10px) translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}

export default Error404;
