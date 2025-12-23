import models from "./models/Index.js";
const { sequelize, Usuario, Publicacion, Comentario } = models;

async function seed() {
  await sequelize.sync({ force: true });

  console.log("🌱 Iniciando seed de la base de datos...");

  try {
    // === CREAR USUARIOS ===
    console.log("👤 Creando usuarios...");
    const usuarios = await Usuario.bulkCreate([
      {
        nombre: "Juan Pérez",
        correo: "juan.perez@email.com",
        ciudad: "Madrid",
      },
      {
        nombre: "María González",
        correo: "maria.gonzalez@email.com",
        ciudad: "Barcelona",
      },
      {
        nombre: "Carlos López",
        correo: "carlos.lopez@email.com",
        ciudad: "Valencia",
      },
      {
        nombre: "Ana Martín",
        correo: "ana.martin@email.com",
        ciudad: "Sevilla",
      },
      {
        nombre: "Pedro Sánchez",
        correo: "pedro.sanchez@email.com",
        ciudad: "Bilbao",
      },
    ]);

    console.log(`✅ ${usuarios.length} usuarios creados`);

    // === CREAR PUBLICACIONES ===
    console.log("📝 Creando publicaciones...");
    const publicaciones = await Publicacion.bulkCreate([
      {
        titulo: "Introducción a JavaScript",
        cuerpo:
          "JavaScript es un lenguaje de programación versátil que se utiliza principalmente para el desarrollo web. En este post exploraremos sus conceptos básicos.",
        usuarioId: usuarios[0].id,
      },
      {
        titulo: "Guía de Node.js para principiantes",
        cuerpo:
          "Node.js permite ejecutar JavaScript en el servidor. Aprende cómo crear tu primera aplicación backend con esta potente tecnología.",
        usuarioId: usuarios[1].id,
      },
      {
        titulo: "React vs Vue.js: ¿Cuál elegir?",
        cuerpo:
          "Comparación detallada entre dos de los frameworks de JavaScript más populares. Analizamos pros, contras y casos de uso.",
        usuarioId: usuarios[0].id,
      },
      {
        titulo: "Bases de datos SQL vs NoSQL",
        cuerpo:
          "Diferencias fundamentales entre bases de datos relacionales y no relacionales. ¿Cuándo usar cada una?",
        usuarioId: usuarios[2].id,
      },
      {
        titulo: "DevOps para desarrolladores",
        cuerpo:
          "Conceptos esenciales de DevOps que todo desarrollador debería conocer. Docker, CI/CD y automatización.",
        usuarioId: usuarios[3].id,
      },
      {
        titulo: "Seguridad en aplicaciones web",
        cuerpo:
          "Principales vulnerabilidades web y cómo proteger tus aplicaciones. OWASP Top 10 explicado.",
        usuarioId: usuarios[4].id,
      },
      {
        titulo: "Programación funcional en JavaScript",
        cuerpo:
          "Explora los conceptos de programación funcional aplicados a JavaScript. Map, filter, reduce y más.",
        usuarioId: usuarios[1].id,
      },
    ]);

    console.log(`✅ ${publicaciones.length} publicaciones creadas`);

    // === CREAR COMENTARIOS ===
    console.log("💬 Creando comentarios...");
    const comentarios = await Comentario.bulkCreate([
      {
        nombre: usuarios[1].nombre,
        correo: usuarios[1].correo,
        cuerpo: "Excelente explicación, muy claro y conciso.",
        publicacionId: publicaciones[0].id,
      },
      {
        nombre: usuarios[2].nombre,
        correo: usuarios[2].correo,
        cuerpo: "Me ayudó mucho este tutorial, gracias por compartir.",
        publicacionId: publicaciones[0].id,
      },
      {
        nombre: usuarios[3].nombre,
        correo: usuarios[3].correo,
        cuerpo: "¿Podrías profundizar más en el tema de callbacks?",
        publicacionId: publicaciones[0].id,
      },
      {
        nombre: usuarios[0].nombre,
        correo: usuarios[0].correo,
        cuerpo: "Node.js es increíble, definitivamente lo voy a aprender.",
        publicacionId: publicaciones[1].id,
      },
      {
        nombre: usuarios[4].nombre,
        correo: usuarios[4].correo,
        cuerpo: "Prefiero React, tiene una comunidad más grande.",
        publicacionId: publicaciones[2].id,
      },
      {
        nombre: usuarios[3].nombre,
        correo: usuarios[3].correo,
        cuerpo: "Vue.js es más fácil de aprender para principiantes.",
        publicacionId: publicaciones[2].id,
      },
      {
        nombre: usuarios[1].nombre,
        correo: usuarios[1].correo,
        cuerpo: "MongoDB es genial para proyectos pequeños.",
        publicacionId: publicaciones[3].id,
      },
      {
        nombre: usuarios[2].nombre,
        correo: usuarios[2].correo,
        cuerpo: "Docker cambió mi forma de desarrollar aplicaciones.",
        publicacionId: publicaciones[4].id,
      },
      {
        nombre: usuarios[0].nombre,
        correo: usuarios[0].correo,
        cuerpo: "La seguridad debería ser prioridad desde el inicio.",
        publicacionId: publicaciones[5].id,
      },
      {
        nombre: usuarios[4].nombre,
        correo: usuarios[4].correo,
        cuerpo: "Map y filter son mis funciones favoritas de JavaScript.",
        publicacionId: publicaciones[6].id,
      },
      {
        nombre: usuarios[3].nombre,
        correo: usuarios[3].correo,
        cuerpo: "¿Hay algún libro que recomiendes sobre el tema?",
        publicacionId: publicaciones[6].id,
      },
      {
        nombre: usuarios[2].nombre,
        correo: usuarios[2].correo,
        cuerpo: "Muy buen análisis, me sirvió para decidir.",
        publicacionId: publicaciones[2].id,
      },
    ]);

    console.log(`✅ ${comentarios.length} comentarios creados`);

    console.log("🎉 Seed completado exitosamente!");
    console.log(`
📊 RESUMEN:
- Usuarios: ${usuarios.length}
- Publicaciones: ${publicaciones.length}  
- Comentarios: ${comentarios.length}
        `);
  } catch (error) {
    console.error("❌ Error durante el seed:", error);
    throw error;
  }
}

// Ejecutar el seed automáticamente
seed()
  .then(() => {
    console.log("✅ Seed ejecutado correctamente");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Error ejecutando seed:", error);
    process.exit(1);
  });

export default seed;
