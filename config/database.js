const { Sequelize } = require("sequelize");
require("dotenv").config();

// Instancia de Sequelize con los datos de conexion a PostgreSQL
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "postgres",
    logging: false, // poner true para ver las consultas SQL en consola
  }
);

// Funcion para probar la conexion
const conectarDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexion a PostgreSQL establecida correctamente.");
  } catch (error) {
    console.error("Error al conectar a la base de datos:", error.message);
  }
};

module.exports = { sequelize, conectarDB };
