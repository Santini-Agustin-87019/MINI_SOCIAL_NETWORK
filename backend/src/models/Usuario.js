import { DataTypes } from "sequelize";
import sequelize from "../db.js";

// Definición del modelo Usuario
const Usuario = sequelize.define(
  "Usuario",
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
      unique: true,
      validate: {
        isEmail: true,
        notEmpty: true,
      },
    },
    ciudad: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        trim(value) {
          if (value && typeof value === "string") {
            this.setDataValue("ciudad", value.trim());
          }
        },
      },
    },
  },
  {
    tableName: "usuarios", // Nombre de la tabla en la base de datos
    timestamps: false,
  }
);

export default Usuario;
