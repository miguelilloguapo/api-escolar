const Estudiante = require("../models/Estudiante");
const Curso = require("../models/Curso");

// GET /api/estudiantes -> listar todos (incluyendo su curso)
const obtenerEstudiantes = async (req, res) => {
  try {
    const estudiantes = await Estudiante.findAll({
      include: { model: Curso, as: "curso" },
    });
    res.json(estudiantes);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener estudiantes.", error: error.message });
  }
};

// GET /api/estudiantes/:id -> obtener uno
const obtenerEstudiante = async (req, res) => {
  try {
    const estudiante = await Estudiante.findByPk(req.params.id, {
      include: { model: Curso, as: "curso" },
    });
    if (!estudiante) return res.status(404).json({ mensaje: "Estudiante no encontrado." });
    res.json(estudiante);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener el estudiante.", error: error.message });
  }
};

// POST /api/estudiantes -> crear
const crearEstudiante = async (req, res) => {
  try {
    const estudiante = await Estudiante.create(req.body);
    res.status(201).json(estudiante);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al crear el estudiante.", error: error.message });
  }
};

// PUT /api/estudiantes/:id -> actualizar
const actualizarEstudiante = async (req, res) => {
  try {
    const estudiante = await Estudiante.findByPk(req.params.id);
    if (!estudiante) return res.status(404).json({ mensaje: "Estudiante no encontrado." });

    await estudiante.update(req.body);
    res.json(estudiante);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al actualizar el estudiante.", error: error.message });
  }
};

// DELETE /api/estudiantes/:id -> eliminar
const eliminarEstudiante = async (req, res) => {
  try {
    const estudiante = await Estudiante.findByPk(req.params.id);
    if (!estudiante) return res.status(404).json({ mensaje: "Estudiante no encontrado." });

    await estudiante.destroy();
    res.json({ mensaje: "Estudiante eliminado correctamente." });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar el estudiante.", error: error.message });
  }
};

module.exports = {
  obtenerEstudiantes,
  obtenerEstudiante,
  crearEstudiante,
  actualizarEstudiante,
  eliminarEstudiante,
};
