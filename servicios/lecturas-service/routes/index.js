const express = require("express");
const router = express.Router();
const lecturasController = require("../controllers/lecturasController");
const { autenticar, soloAdmin } = require('../../middleware/auth');

router.get("/", lecturasController.getLecturas);
router.post("/", autenticar, soloAdmin, lecturasController.createLectura);

module.exports = router;
