// Dentro de este archivo index.js, importamos y asociamos los modelos definidos en otros archivos
import sequelize from "../db.js";
import Usuario from "./Usuario.js";
import Publicacion from "./Publicacion.js";
import Comentario from "./Comentario.js";

// Definición de las relaciones entre los modelos

// Un Usuario puede tener muchas Publicaciones
Usuario.hasMany(Publicacion, { foreignKey: "usuarioId", as: "publicaciones" });
Publicacion.belongsTo(Usuario, { foreignKey: "usuarioId", as: "usuario" });

// Una Publicacion puede tener muchos Comentarios
Publicacion.hasMany(Comentario, {
  foreignKey: "publicacionId",
  as: "comentarios",
});
Comentario.belongsTo(Publicacion, {
  foreignKey: "publicacionId",
  as: "publicacion",
});

// Exportamos los modelos y la instancia de sequelize para usarlos en otros archivos
export default { sequelize, Usuario, Publicacion, Comentario };
