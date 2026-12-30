import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";

export const EstudianteModel = sequelize.define(
  "estudiantes",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    correo: {
      type: DataTypes.STRING(120),
      allowNull: false,
      unique: true,
    },
    carrera: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    semestre: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    timestamps: true,
  }
);