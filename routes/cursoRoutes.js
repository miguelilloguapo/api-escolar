const express = require("express");
const router = express.Router();
const verificarToken = require("../middlewares/auth");
const {
  obtenerCursos,
  obtenerCurso,
  crearCurso,
  actualizarCurso,
  eliminarCurso,
} = require("../controllers/cursoController");

router.get("/", verificarToken, obtenerCursos);
router.get("/:id", verificarToken, obtenerCurso);
router.post("/", verificarToken, crearCurso);
router.put("/:id", verificarToken, actualizarCurso);
router.delete("/:id", verificarToken, eliminarCurso);

module.exports = router;
