import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import PublicacionForm from "../components/PublicacionForm";
import Cargando from "../components/Cargando";

function EditarPublicacion() {
  const { id } = useParams(); //obtiene id de query
  const navigate = useNavigate();

  const [publicacion, setPublicacion] = useState(null); //datos publicacion
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [errorCarga, setErrorCarga] = useState(null);
  const [errorGuardado, setErrorGuardado] = useState(null);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        // Activa el estado de carga
        setCargando(true);
        setErrorCarga(null);

        // Realiza la petición GET a la API con el ID de la publicación
        const response = await api.get(`/publicaciones/${id}`);

        // Guarda los datos de la publicación en el estado
        setPublicacion(response.data);
      } catch (err) {
        console.error("Error al cargar la publicación:", err);
        setErrorCarga(
          "Error al cargar los datos de la publicación. Inténtalo de nuevo."
        );
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
  }, [id]);

  const handleGuardar = async (datosFormulario) => {
    try {
      setGuardando(true);
      setErrorGuardado(null);

      // Envía la petición PUT a la API con los nuevos datos
      await api.put(`/publicaciones/${id}`, {
        titulo: datosFormulario.titulo,
        cuerpo: datosFormulario.cuerpo,
      });

      // Si tiene éxito, navega de vuelta a la página anterior
      navigate(-1);
    } catch (err) {
      // Si falla, registra el error y muestra un mensaje al usuario
      console.error("Error al guardar la publicación:", err);
      setErrorGuardado("Error al guardar los cambios. Revisa los datos.");
    } finally {
      // Siempre desactiva el estado de guardado
      setGuardando(false);
    }
  };

  const handleCancelar = () => {
    navigate(-1);
  };

  if (cargando) {
    return <Cargando />;
  }

  if (errorCarga) {
    return (
      <div className="alert alert-danger" role="alert">
        {errorCarga}
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h2 className="mb-4 text-center">Editar Publicación</h2>

          {/* Renderiza el formulario reutilizable pasándole las props necesarias */}
          {publicacion && (
            <PublicacionForm
              titulo={publicacion.titulo} // Valor inicial del título
              cuerpo={publicacion.cuerpo} // Valor inicial del cuerpo
              onSubmit={handleGuardar} // Función a ejecutar al guardar
              onCancel={handleCancelar} // Función a ejecutar al cancelar
              loading={guardando} // Deshabilita el formulario mientras guarda
              textBoton="Guardar Cambios" // Texto personalizado del botón
            />
          )}

          {/* Muestra mensaje de error si falló el guardado (petición PUT) */}
          {errorGuardado && (
            <div className="alert alert-danger mt-3" role="alert">
              {errorGuardado}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EditarPublicacion;
