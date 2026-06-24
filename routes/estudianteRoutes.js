const express = require("express");
const router = express.Router();
const verificarToken = require("../middlewares/auth");
const {
  obtenerEstudiantes,
  obtenerEstudiante,
  crearEstudiante,
  actualizarEstudiante,
  eliminarEstudiante,
} = require("../controllers/estudianteController");

router.get("/", verificarToken, obtenerEstudiantes);
router.get("/:id", verificarToken, obtenerEstudiante);
router.post("/", verificarToken, crearEstudiante);
router.put("/:id", verificarToken, actualizarEstudiante);
router.delete("/:id", verificarToken, eliminarEstudiante);

module.exports = router;
