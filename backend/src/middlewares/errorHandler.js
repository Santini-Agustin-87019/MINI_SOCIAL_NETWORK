const errorHandler = (err, req, res, next) => {
  console.error("ERROR CAPTURADO:", err.message || err);

  // Detectar errores de Sequelize (como validaciones)
  if (err.name === "SequelizeValidationError") {
    const mensajes = err.errors.map((e) => e.message).join(". ");
    return res.status(400).json({
      error: true,
      mensaje: `Error de validación: ${mensajes}`,
    });
  }

  // Detectar errores de restricción única (ej. email duplicado)
  if (err.name === "SequelizeUniqueConstraintError") {
    const field = Object.keys(err.fields)[0];
    return res.status(409).json({
      // 409 Conflict
      error: true,
      mensaje: `El campo '${field}' ya existe.`,
    });
  }

  // Si el error ya tiene un status (como los 404 o 400 que definimos), usarlo.
  const statusCode = err.statusCode || 500;

  // Formato de error obligatorio [cite: 108]
  res.status(statusCode).json({
    error: true,
    mensaje: err.message || "Error interno del servidor.",
  });
};

export default errorHandler;
