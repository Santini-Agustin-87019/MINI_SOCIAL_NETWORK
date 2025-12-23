import { DataTypes } from "sequelize";
import sequelize from "../db.js";

// Definicion del modelo Publicacion
const Publicacion = sequelize.define(
  "Publicacion",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        trim(value) {
          if (value && typeof value === "string") {
            this.setDataValue("titulo", value.trim());
          }
        },
      },
    },
    cuerpo: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
        trim(value) {
          if (value && typeof value === "string") {
            this.setDataValue("cuerpo", value.trim());
          }
        },
      },
    },
    usuarioId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "publicaciones", // Nombre de la tabla en la base de datos
    timestamps: false,
  }
);

export default Publicacion;
