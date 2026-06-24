const Curso = require("../models/Curso");
const Estudiante = require("../models/Estudiante");

// GET /api/cursos -> listar todos (incluyendo sus estudiantes)
const obtenerCursos = async (req, res) => {
  try {
    const cursos = await Curso.findAll({
      include: { model: Estudiante, as: "estudiantes" },
    });
    res.json(cursos);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener cursos.", error: error.message });
  }
};

// GET /api/cursos/:id -> obtener uno
const obtenerCurso = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id, {
      include: { model: Estudiante, as: "estudiantes" },
    });
    if (!curso) return res.status(404).json({ mensaje: "Curso no encontrado." });
    res.json(curso);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener el curso.", error: error.message });
  }
};

// POST /api/cursos -> crear
const crearCurso = async (req, res) => {
  try {
    const curso = await Curso.create(req.body);
    res.status(201).json(curso);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al crear el curso.", error: error.message });
  }
};

// PUT /api/cursos/:id -> actualizar
const actualizarCurso = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ mensaje: "Curso no encontrado." });

    await curso.update(req.body);
    res.json(curso);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al actualizar el curso.", error: error.message });
  }
};

// DELETE /api/cursos/:id -> eliminar
const eliminarCurso = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ mensaje: "Curso no encontrado." });

    await curso.destroy();
    res.json({ mensaje: "Curso eliminado correctamente." });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar el curso.", error: error.message });
  }
};

module.exports = {
  obtenerCursos,
  obtenerCurso,
  crearCurso,
  actualizarCurso,
  eliminarCurso,
};
