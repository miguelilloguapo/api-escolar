const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");
const Curso = require("./Curso");

// MODELO 3: Estudiante
const Estudiante = sequelize.define(
  "Estudiante",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    matricula: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    edad: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    cursoId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Curso,
        key: "id",
      },
    },
  },
  {
    tableName: "estudiantes",
    timestamps: true,
  }
);

// Relacion: un Curso tiene muchos Estudiantes / un Estudiante pertenece a un Curso
Curso.hasMany(Estudiante, { foreignKey: "cursoId", as: "estudiantes" });
Estudiante.belongsTo(Curso, { foreignKey: "cursoId", as: "curso" });

module.exports = Estudiante;
