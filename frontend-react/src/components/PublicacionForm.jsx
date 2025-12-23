import React, { useState, useEffect } from "react";

function PublicacionForm({
  titulo: tituloInicial = "",
  cuerpo: cuerpoInicial = "",
  onSubmit,
  onCancel,
  loading = false,
  textBoton = "Guardar",
}) {

  const [titulo, setTitulo] = useState(tituloInicial); // Valor actual
  const [cuerpo, setCuerpo] = useState(cuerpoInicial); // Valor actual
  const [errors, setErrors] = useState({}); // errores

  useEffect(() => {
    setTitulo(tituloInicial);
    setCuerpo(cuerpoInicial);
  }, [tituloInicial, cuerpoInicial]);

  // validacion
  const validarFormulario = () => {
    const nuevosErrores = {};

    //valida titulo
    if (!titulo.trim()) {
      nuevosErrores.titulo = "El título no puede estar vacío.";
    } else if (titulo.length > 100) {
      nuevosErrores.titulo = "El título no puede exceder los 100 caracteres.";
    }

    //valida cuerpo
    if (!cuerpo.trim()) {
      nuevosErrores.cuerpo = "El cuerpo no puede estar vacío.";
    } else if (cuerpo.trim().length < 10) {
      nuevosErrores.cuerpo = "El cuerpo debe tener al menos 10 caracteres.";
    }

    //errores
    setErrors(nuevosErrores);

    //true si no hay errores
    return Object.keys(nuevosErrores).length === 0;
  };

  /**
   * 1. Previene el comportamiento por defecto del formulario (recarga de página)
   * 2. Valida los campos del formulario
   * 3. Si hay errores, detiene el proceso
   * 4. Si la validación es exitosa, ejecuta la función onSubmit del componente padre
   */
  const handleSubmit = (e) => {
    e.preventDefault(); //la pagina no se recarga al enviar el form

    if (!validarFormulario()) {    //si la validación falla, detiene el envío
      return;
    }

    onSubmit({ titulo: titulo.trim(), cuerpo: cuerpo.trim() });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="titulo" className="form-label fw-bold">
          Título
        </label>


        <input
          type="text"
          className={`form-control ${errors.titulo ? "is-invalid" : ""}`}
          id="titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          maxLength={100} 
          disabled={loading}
        />


        {errors.titulo && (
          <div className="invalid-feedback">{errors.titulo}</div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="cuerpo" className="form-label fw-bold">
          Contenido
        </label>

        <textarea
          className={`form-control ${errors.cuerpo ? "is-invalid" : ""}`}
          id="cuerpo"
          rows="6"
          value={cuerpo}
          onChange={(e) => setCuerpo(e.target.value)}
          disabled={loading} // Deshabilita mientras se guarda
        ></textarea>


        {errors.cuerpo && (
          <div className="invalid-feedback">{errors.cuerpo}</div>
        )}

        <div className="form-text">Requerido: Mínimo 10 caracteres.</div>
      </div>

      <div className="d-flex justify-content-end gap-2 mt-4">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={loading} 
        >
          Cancelar
        </button>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >


          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Guardando...
            </>
          ) : (
            textBoton
          )}
        </button>
      </div>
    </form>
  );
}

export default PublicacionForm;
