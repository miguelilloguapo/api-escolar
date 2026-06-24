const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { sequelize, conectarDB } = require("./config/database");

// Importar modelos para que Sequelize los registre y cree las tablas
require("./models/Usuario");
require("./models/Curso");
require("./models/Estudiante");

// Importar rutas
const authRoutes = require("./routes/authRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");
const cursoRoutes = require("./routes/cursoRoutes");
const estudianteRoutes = require("./routes/estudianteRoutes");

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Ruta de bienvenida
app.get("/", (req, res) => {
  res.json({ mensaje: "API Escolar funcionando correctamente." });
});

// Registrar rutas
app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/cursos", cursoRoutes);
app.use("/api/estudiantes", estudianteRoutes);

const PORT = process.env.PORT || 3000;

// Iniciar el servidor y sincronizar la base de datos
const iniciarServidor = async () => {
  await conectarDB();
  // sync() crea las tablas en la base de datos si no existen
  await sequelize.sync({ alter: true });
  console.log("Tablas sincronizadas con la base de datos.");

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
};

iniciarServidor();
