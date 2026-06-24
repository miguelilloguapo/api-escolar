const jwt = require("jsonwebtoken");
require("dotenv").config();

// Middleware que protege las rutas verificando el token JWT
const verificarToken = (req, res, next) => {
  // El token se envia en el header: Authorization: Bearer <token>
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ mensaje: "Acceso denegado. No se proporciono un token." });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verificar y decodificar el token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded; // se adjuntan los datos del usuario a la peticion
    next(); // continuar a la siguiente funcion
  } catch (error) {
    return res.status(403).json({ mensaje: "Token invalido o expirado." });
  }
};

module.exports = verificarToken;
