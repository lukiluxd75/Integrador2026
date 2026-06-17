const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");

const noticiasRoutes = require("./routes");
dotenv.config();
const pool = require('./config/database');
const { gracefulShutdown } = require('../middleware/robustez');

const app = express();
const PORT = process.env.PORT || 5005;

const ORIGENES_PERMITIDOS = (process.env.CORS_ORIGINS || 'http://localhost:3000').split(',');

app.use(helmet());
app.use(cors({ origin: ORIGENES_PERMITIDOS, credentials: true }));
app.use(express.json({ limit: '1mb' }));

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} /noticias${req.path}`);
  next();
});

app.use("/", noticiasRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: "noticias-service", port: PORT });
});

app.use((err, req, res, next) => {
  console.error("Error:", err.stack);
  res.status(500).json({ error: "Error interno del servicio" });
});

app.use("*", (req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

const server = app.listen(PORT, () => {
  console.log(`\n Servicio de Noticias corriendo en http://localhost:${PORT}`);
});

