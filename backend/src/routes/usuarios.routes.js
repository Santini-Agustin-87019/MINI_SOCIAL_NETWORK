import express from "express";
import models from "../models/Index.js";
import { Op } from "sequelize";

const { Usuario } = models;

const router = express.Router();

// === FUNCIONES AUXILIARES ===
const validarEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// === ENDOPINTS PARA USUARIOS ===
// ---- GET ----
// GET /api/usuarios - Obtener todos los usuarios con query parameters
router.get("/", async (req, res) => {
  try {
    // Extraer query parameters con valores por defecto
    const { q = "", pagina = 1, limite = 10 } = req.query;

    // Convertir a números y validar
    const paginaNum = parseInt(pagina);
    const limiteNum = parseInt(limite);

    // Validaciones
    if (isNaN(paginaNum) || paginaNum < 1) {
      return res.status(400).json({
        error: true,
        mensaje: "El parámetro 'pagina' debe ser un número mayor a 0.",
      });
    }

    if (isNaN(limiteNum) || limiteNum < 1 || limiteNum > 100) {
      return res.status(400).json({
        error: true,
        mensaje: "El parámetro 'limite' debe ser un número entre 1 y 100.",
      });
    }

    // Calcular offset para paginación
    const offset = (paginaNum - 1) * limiteNum;

    // Construir condiciones de búsqueda
    const whereCondition = {};
    if (q.trim()) {
      whereCondition[Op.or] = [
        { nombre: { [Op.like]: `%${q.trim()}%` } },
        { correo: { [Op.like]: `%${q.trim()}%` } },
        { ciudad: { [Op.like]: `%${q.trim()}%` } },
      ];
    }

    // Ejecutar consulta con paginación y búsqueda
    const { count, rows } = await Usuario.findAndCountAll({
      where: whereCondition,
      order: [["id", "ASC"]],
      limit: limiteNum,
      offset: offset,
    });

    // Calcular información de paginación
    const totalPaginas = Math.ceil(count / limiteNum);

    res.json({
      usuarios: rows,
      paginacion: {
        paginaActual: paginaNum,
        totalPaginas,
        totalUsuarios: count,
        limite: limiteNum,
        hayPaginaSiguiente: paginaNum < totalPaginas,
        hayPaginaAnterior: paginaNum > 1,
      },
    });
  } catch (error) {
    console.error("Error al obtener usuarios:", error);

    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al obtener usuarios.",
    });
  }
});

// GET /api/usuarios/:id - Obtener un usuario por ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        mensaje: "El ID proporcionado no es un número válido.",
      });
    }

    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        error: true,
        mensaje: `Usuario con ID ${id} no encontrado.`,
      });
    }

    res.json(usuario);
  } catch (error) {
    console.error("Error al obtener usuario por ID:", error);

    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al obtener usuario por ID.",
    });
  }
});

// GET /api/usuarios/:id/publicaciones - Obtener un usuario junto con sus publicaciones
router.get("/:id/publicaciones", async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        mensaje: "El ID proporcionado no es un número válido.",
      });
    }

    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        error: true,
        mensaje: `Usuario con ID ${id} no encontrado.`,
      });
    }

    const publicaciones = await usuario.getPublicaciones();

    res.json(publicaciones);
  } catch (error) {
    console.error("Error al obtener publicaciones del usuario:", error);

    res.status(500).json({
      error: true,
      mensaje:
        "Error interno del servidor al obtener publicaciones del usuario.",
    });
  }
});

// ---- POST ----
// POST /api/usuarios - Crear un nuevo usuario
router.post("/", async (req, res) => {
  try {
    const { nombre, correo, ciudad } = req.body;

    if (!nombre || !correo || !ciudad) {
      return res.status(400).json({
        error: true,
        mensaje: "Faltan datos obligatorios: nombre, correo o ciudad.",
      });
    }

    const existeUsuario = await Usuario.findOne({ where: { correo } });

    if (!validarEmail(correo.trim())) {
      return res.status(400).json({
        error: true,
        mensaje: "El correo proporcionado no es válido.",
      });
    }

    if (existeUsuario) {
      return res.status(409).json({
        error: true,
        mensaje: "Ya existe un usuario con el correo proporcionado.",
      });
    }

    const nuevoUsuario = await Usuario.create({
      nombre: nombre.trim(),
      correo: correo.trim().toLowerCase(),
      ciudad: ciudad.trim(),
    });

    res.status(201).json(nuevoUsuario);
  } catch (error) {
    console.error("Error al crear usuario:", error);

    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al crear usuario.",
    });
  }
});

// ---- PUT ----
// PUT /api/usuarios/:id - Actualizar un usuario existente
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, correo, ciudad } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        mensaje: "El ID proporcionado no es un número válido.",
      });
    }

    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        error: true,
        mensaje: `Usuario con ID ${id} no encontrado.`,
      });
    }

    if (!nombre || !correo || !ciudad) {
      return res.status(400).json({
        error: true,
        mensaje: "Faltan datos obligatorios: nombre, correo o ciudad.",
      });
    }

    if (!validarEmail(correo.trim())) {
      return res.status(400).json({
        error: true,
        mensaje: "El correo proporcionado no es válido.",
      });
    }

    const existeUsuario = await Usuario.findOne({
      where: {
        correo: correo.trim().toLowerCase(),
        id: { [Op.ne]: id },
      },
    });

    if (existeUsuario) {
      return res.status(409).json({
        error: true,
        mensaje: "Ya existe otro usuario con el correo proporcionado.",
      });
    }

    usuario.nombre = nombre.trim();
    usuario.correo = correo.trim().toLowerCase();
    usuario.ciudad = ciudad.trim();

    await usuario.save();

    res.json(usuario);
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al actualizar usuario.",
    });
  }
});

// ---- DELETE ----
// DELETE /api/usuarios/:id - Eliminar un usuario por ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        mensaje: "El ID proporcionado no es un número válido.",
      });
    }

    const usuario = await Usuario.findByPk(id);
    if (!usuario) {
      return res.status(404).json({
        error: true,
        mensaje: `Usuario con ID ${id} no encontrado.`,
      });
    }

    await usuario.destroy();

    res.json({ mensaje: `Usuario con ID ${id} eliminado correctamente.` });
  } catch (error) {
    console.error("Error al eliminar usuario:", error);

    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al eliminar usuario.",
    });
  }
});
export default router;
