const jwt = require("jsonwebtoken");
const Usuario = require("../models/Usuario");
require("dotenv").config();

// Generar un token JWT a partir del usuario
const generarToken = (usuario) => {
  return jwt.sign(
    { id: usuario.id, email: usuario.email, rol: usuario.rol },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES || "1d" }
  );
};

// POST /api/auth/registro -> crear un nuevo usuario
const registro = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    const existe = await Usuario.findOne({ where: { email } });
    if (existe) {
      return res.status(400).json({ mensaje: "El email ya esta registrado." });
    }

    const usuario = await Usuario.create({ nombre, email, password, rol });

    res.status(201).json({
      mensaje: "Usuario registrado correctamente.",
      usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email },
      token: generarToken(usuario),
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error en el servidor.", error: error.message });
  }
};

// POST /api/auth/login -> iniciar sesion
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const usuario = await Usuario.findOne({ where: { email } });
    if (!usuario) {
      return res.status(401).json({ mensaje: "Credenciales incorrectas." });
    }

    const passwordValido = await usuario.validarPassword(password);
    if (!passwordValido) {
      return res.status(401).json({ mensaje: "Credenciales incorrectas." });
    }

    res.json({
      mensaje: "Inicio de sesion exitoso.",
      usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email },
      token: generarToken(usuario),
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error en el servidor.", error: error.message });
  }
};

module.exports = { registro, login };
