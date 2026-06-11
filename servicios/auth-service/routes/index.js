const express = require("express");
const rateLimit = require("express-rate-limit");
const router = express.Router();
const authController = require("./authController");

const limiterLogin = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Demasiados intentos. Intenta de nuevo en 15 minutos.' },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post("/login", limiterLogin, authController.login);
router.post("/register", authController.register);
router.get("/verify", authController.verify);
router.get("/users", authController.soloAdmin, authController.getUsers);
router.put("/users/:id", authController.soloAdmin, authController.updateUser);
router.delete("/users/:id", authController.soloAdmin, authController.deleteUser);

module.exports = router;