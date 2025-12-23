import { DataTypes } from "sequelize";
import sequelize from "../db.js";

// Definición del modelo Comentario
const Comentario = sequelize.define(
  "Comentario",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        trim(value) {
          if (value && typeof value === "string") {
            this.setDataValue("nombre", value.trim());
          }
        },
      },
    },
    correo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
        notEmpty: true,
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
    publicacionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "comentarios", // Nombre de la tabla en la base de datos
    timestamps: false,
  }
);

export default Comentario;
