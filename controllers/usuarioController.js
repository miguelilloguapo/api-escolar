const Usuario = require("../models/Usuario");

// GET /api/usuarios -> listar todos
const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({
      attributes: { exclude: ["password"] },
    });
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener usuarios.", error: error.message });
  }
};

// GET /api/usuarios/:id -> obtener uno
const obtenerUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id, {
      attributes: { exclude: ["password"] },
    });
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener el usuario.", error: error.message });
  }
};

// POST /api/usuarios -> crear
const crearUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.create(req.body);
    const { password, ...datos } = usuario.toJSON();
    res.status(201).json(datos);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al crear el usuario.", error: error.message });
  }
};

// PUT /api/usuarios/:id -> actualizar
const actualizarUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });

    await usuario.update(req.body);
    const { password, ...datos } = usuario.toJSON();
    res.json(datos);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al actualizar el usuario.", error: error.message });
  }
};

// DELETE /api/usuarios/:id -> eliminar
const eliminarUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });

    await usuario.destroy();
    res.json({ mensaje: "Usuario eliminado correctamente." });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar el usuario.", error: error.message });
  }
};

module.exports = {
  obtenerUsuarios,
  obtenerUsuario,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
};
