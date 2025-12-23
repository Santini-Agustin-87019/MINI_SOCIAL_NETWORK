import express from "express";
import models from "../models/Index.js";
import { Op } from "sequelize";

const router = express.Router();
const { Usuario, Publicacion } = models;

// === ENDOPINTS PARA PUBLICACIONES ===
// ---- GET ----
// GET /api/publicaciones - Obtener todas las publicaciones con query parameters
router.get("/", async (req, res) => {
  try {
    // Extraer query parameters con valores por defecto
    const {
      q = "",
      usuarioId = "",
      pagina = 1,
      limite = 10,
      titulo = "",
      cuerpo = "",
    } = req.query;

    // Convertir a números y validar paginación
    const paginaNum = parseInt(pagina);
    const limiteNum = parseInt(limite);

    // Validaciones de paginación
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

    // Validar usuarioId si se proporciona
    if (usuarioId && isNaN(parseInt(usuarioId))) {
      return res.status(400).json({
        error: true,
        mensaje: "El parámetro 'usuarioId' debe ser un número válido.",
      });
    }

    // Verificar que el usuario existe si se proporciona usuarioId
    if (usuarioId) {
      const usuarioExiste = await Usuario.findByPk(parseInt(usuarioId));
      if (!usuarioExiste) {
        return res.status(404).json({
          error: true,
          mensaje: `Usuario con ID ${usuarioId} no encontrado.`,
        });
      }
    }

    // Calcular offset para paginación
    const offset = (paginaNum - 1) * limiteNum;

    // Construir condiciones de búsqueda
    const whereCondition = {};

    // Búsqueda general (q) - busca en título y cuerpo
    if (q.trim()) {
      whereCondition[Op.or] = [
        // AJUSTE 2: Usar Op.like para SQLite
        { titulo: { [Op.like]: `%${q.trim()}%` } },
        { cuerpo: { [Op.like]: `%${q.trim()}%` } },
      ];
    }

    // Filtro por usuario específico
    if (usuarioId) {
      whereCondition.usuarioId = parseInt(usuarioId);
    }

    // Filtro específico por título
    if (titulo.trim()) {
      // AJUSTE 2: Usar Op.like para SQLite
      whereCondition.titulo = { [Op.like]: `%${titulo.trim()}%` };
    }

    // Filtro específico por cuerpo
    if (cuerpo.trim()) {
      // AJUSTE 2: Usar Op.like para SQLite
      whereCondition.cuerpo = { [Op.like]: `%${cuerpo.trim()}%` };
    }

    // Ejecutar consulta con paginación y búsqueda
    const { count, rows } = await Publicacion.findAndCountAll({
      where: whereCondition,
      // AJUSTE 3: Orden ASC por defecto
      order: [["id", "ASC"]], 
      limit: limiteNum,
      offset: offset,
      include: [
        {
          association: "usuario", // Incluir información del usuario
          attributes: ["id", "nombre", "correo"], // Solo campos necesarios
        },
      ],
    });

    // Calcular información de paginación
    const totalPaginas = Math.ceil(count / limiteNum);

    res.json({
      publicaciones: rows,
      paginacion: {
        paginaActual: paginaNum,
        totalPaginas,
        totalPublicaciones: count,
        limite: limiteNum,
        hayPaginaSiguiente: paginaNum < totalPaginas,
        hayPaginaAnterior: paginaNum > 1,
      },
      filtros: {
        busquedaGeneral: q || null,
        usuarioId: usuarioId || null,
        titulo: titulo || null,
        cuerpo: cuerpo || null,
      },
    });
  } catch (error) {
    console.error("Error al obtener publicaciones:", error);

    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al obtener publicaciones.",
    });
  }
});

// GET /api/publicaciones/:id - Obtener una publicación por ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        mensaje: "El ID proporcionado no es un número válido.",
      });
    }

    const publicacion = await Publicacion.findByPk(id);

    if (!publicacion) {
      return res.status(404).json({
        error: true,
        mensaje: `Publicación con ID ${id} no encontrada.`,
      });
    }

    res.json(publicacion);
  } catch (error) {
    console.error("Error al obtener publicación por ID:", error);

    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al obtener publicación por ID.",
    });
  }
});

// GET /api/publicaciones/:id/comentarios - Obtener una publicación junto con sus comentarios
router.get("/:id/comentarios", async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        mensaje: "El ID de la publicación no es un número válido.",
      });
    }

    const publicacion = await Publicacion.findByPk(id);

    if (!publicacion) {
      return res.status(404).json({
        error: true,
        mensaje: `Publicación con ID ${id} no encontrada.`,
      });
    }

    const comentarios = await publicacion.getComentarios({
      order: [["id", "ASC"]], // Ordenados por ID
    });

    res.json(comentarios);
  } catch (error) {
    console.error("Error al obtener comentarios de la publicación:", error);
    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor.",
    });
  }
});

// ---- POST ----
// POST /api/publicaciones - Crear una nueva publicación
router.post("/", async (req, res) => {
  try {
    const { titulo, cuerpo, usuarioId } = req.body;

    // Validar campos obligatorios
    if (!titulo || !cuerpo || !usuarioId) {
      return res.status(400).json({
        error: true,
        mensaje:
          "Los campos 'titulo', 'cuerpo' y 'usuarioId' son obligatorios.",
      });
    }

    // Validar que usuarioId sea un número válido
    if (isNaN(parseInt(usuarioId))) {
      return res.status(400).json({
        error: true,
        mensaje: "El usuarioId debe ser un número válido.",
      });
    }

    // Verificar que el usuario existe
    const usuarioExiste = await Usuario.findByPk(parseInt(usuarioId));
    if (!usuarioExiste) {
      return res.status(404).json({
        error: true,
        mensaje: `Usuario con ID ${usuarioId} no encontrado.`,
      });
    }

    const nuevaPublicacion = await Publicacion.create({
      titulo: titulo.trim(),
      cuerpo: cuerpo.trim(),
      usuarioId: parseInt(usuarioId),
    });

    res.status(201).json(nuevaPublicacion);
  } catch (error) {
    console.error("Error al crear publicación:", error);

    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al crear publicación.",
    });
  }
});

// POST /api/publicaciones/:id/comentarios - Agregar un comentario a una publicación
router.post("/:id/comentarios", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, correo, cuerpo } = req.body;

    // 1. Validar el ID de la publicación
    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        mensaje: "El ID de la publicación no es un número válido.",
      });
    }

    // 2. Buscar la publicación
    const publicacion = await Publicacion.findByPk(id);

    // 3. Si no existe, error 404
    if (!publicacion) {
      return res.status(404).json({
        error: true,
        mensaje: `Publicación con ID ${id} no encontrada.`,
      });
    }

    // 4. Crear el comentario usando el método de Sequelize
    // Esto crea el comentario y automáticamente le asigna el publicacionId correcto
    const nuevoComentario = await publicacion.createComentario({
      nombre,
      correo,
      cuerpo,
    });

    res.status(201).json(nuevoComentario); // 201 = Creado exitosamente
  } catch (error) {
    // Manejo de errores de validación de Sequelize (ej. email inválido)
    if (error.name === "SequelizeValidationError") {
      const mensajes = error.errors.map((err) => err.message).join(". ");
      return res.status(400).json({
        error: true,
        mensaje: `Datos inválidos: ${mensajes}`,
      });
    }

    console.error("Error al crear el comentario:", error);
    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al crear el comentario.",
    });
  }
});

// ---- PUT ----
// PUT /api/publicaciones/:id - Actualizar una publicación por ID
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, cuerpo } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        mensaje: "El ID proporcionado no es un número válido.",
      });
    }

    if (!titulo && !cuerpo) {
      return res.status(400).json({
        error: true,
        mensaje:
          "Al menos uno de los campos 'titulo' o 'cuerpo' debe ser proporcionado para la actualización.",
      });
    }

    // Buscar la publicación
    const publicacion = await Publicacion.findByPk(id);
    if (!publicacion) {
      return res.status(404).json({
        error: true,
        mensaje: `Publicación con ID ${id} no encontrada.`,
      });
    }

    // Actualizar solo los campos proporcionados
    if (titulo) publicacion.titulo = titulo.trim();
    if (cuerpo) publicacion.cuerpo = cuerpo.trim();

    await publicacion.save();

    res.json(publicacion);
  } catch (error) {
    console.error("Error al actualizar publicación:", error);

    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al actualizar publicación.",
    });
  }
});

// ---- DELETE ----
// DELETE /api/publicaciones/:id - Eliminar una publicación por ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        mensaje: "El ID proporcionado no es un número válido.",
      });
    }

    const publicacion = await Publicacion.findByPk(id);
    if (!publicacion) {
      return res.status(404).json({
        error: true,
        mensaje: `Publicación con ID ${id} no encontrada.`,
      });
    }

    await publicacion.destroy();

    res.json({
      mensaje: `Publicación con ID ${id} eliminada correctamente.`,
    });
  } catch (error) {
    console.error("Error al eliminar publicación:", error);

    res.status(500).json({
      error: true,
      mensaje: "Error interno del servidor al eliminar publicación.",
    });
  }
});

export default router;
