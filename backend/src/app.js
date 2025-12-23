import express from "express";
import models from "./models/Index.js";
import errorHandler from "./middlewares/errorHandler.js";
import cors from "cors";

// Habilitar CORS para todas las rutas

import usuarioRoutes from "./routes/usuarios.routes.js";
import publicacionRoutes from "./routes/publicacion.routes.js";
import comentarioRoutes from "./routes/comentario.routes.js";

const app = express();
const { sequelize } = models;

// === Middlewares (DEBEN ir ANTES que las rutas) ===
// Configurar CORS para permitir peticiones desde el frontend
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:5173"], // Vite y Create React App
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Middleware para parsear JSON
app.use(express.json());

// === Rutas ===
// Ruta de ejemplo (debe ir antes que las rutas de API para que funcione en "/")
app.get("/", (req, res) => {
  res.json({
    message: "🟢 Servidor funcionando correctamente",
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())} segundos`,
  });
});

app.use("/api/usuarios", usuarioRoutes);
app.use("/api/publicaciones", publicacionRoutes);
app.use("/api/comentarios", comentarioRoutes);

// === Middlewares de manejo de errores (DEBEN ir DESPUÉS de las rutas) ===
// Middleware para manejar rutas no encontradas (404)
app.use((req, res, next) => {
  res.status(404).json({ error: true, mensaje: "Recurso no encontrado (404)" });
});

// Middleware de manejo de errores centralizado (siempre va al final)
app.use(errorHandler);

// === Iniciar el servidor ===
// Definimos el puerto y arrancamos el servidor en el puerto 4000
const PORT = 4000;
sequelize
  .sync()
  .then(() => {
    console.log("\n>>> 🟢 Base de datos sincronizada");
    app.listen(PORT, () =>
      console.log(`>>> 🟢 Sitio escuchando en http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error(">>> 🔴 Error al sincronizar la base de datos:", err);
    process.exit(1);
  });
