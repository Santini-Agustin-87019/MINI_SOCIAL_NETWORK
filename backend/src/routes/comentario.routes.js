import express from "express";
import models from "../models/Index.js";
const { Comentario } = models;

const router = express.Router();

// === ENDOPINTS PARA COMENTARIOS ===
// ---- DELETE ----
// DELETE /api/comentarios/:id - Eliminar un comentario por su ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        mensaje: "El ID proporcionado no es un número válido.",
      });
    }

    const comentario = await Comentario.findByPk(id);

    if (!comentario) {
      return res.status(404).json({
        error: true,
        mensaje: `Comentario con ID ${id} no encontrado.`,
      });
    }

    await comentario.destroy();
    res.json({ mensaje: `Comentario con ID ${id} eliminado correctamente.` });
  } catch (error) {
    console.error("Error al eliminar comentario:", error);

    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al eliminar comentario.",
    });
  }
});

export default router;