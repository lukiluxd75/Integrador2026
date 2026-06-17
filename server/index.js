const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");

const contactRoutes = require("./routes/contacts");
const eventRoutes = require("./routes/events");
const ubicacionesRoutes = require("./routes/ubicaciones");
const noticiasRoutes = require("./routes/noticias");
const reservasMisasRoutes = require("./routes/reservasMisas");
const anunciosRoutes = require("./routes/anuncios");
const lecturas = require("./routes/lectura");
const pool = require("./config/database");
const { gracefulShutdown } = require("../servicios/middleware/robustez");
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const ORIGENES_PERMITIDOS = (process.env.CORS_ORIGINS || 'http://localhost:3000').split(',');

app.use(helmet());
app.use(cors({ origin: ORIGENES_PERMITIDOS, credentials: true }));
app.use(express.json({ limit: '1mb' }));

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});
app.use("/api/anuncios", anunciosRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/ubicaciones", ubicacionesRoutes);
app.use("/api/eventos", eventRoutes);
app.use("/api/noticias", noticiasRoutes);
app.use("/api/lecturas", lecturas);
app.use("/api/reservas-misas", reservasMisasRoutes);
app.get("/api/test", (req, res) => {
  res.json({
    message: "Backend funcionando correctamente",
    timestamp: new Date().toISOString(),
    database: process.env.DB_NAME || "iglesia",
  });
});

app.get("/api/health", async (req, res) => {
  try {
    const [result] = await pool.query("SELECT 1 as test");
    res.json({
      status: "healthy",
      database: "connected",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: "unhealthy",
      database: "disconnected",
      error: error.message,
    });
  }
});

app.use((err, req, res, next) => {
  console.error("Error:", err.stack);
  res.status(500).json({ error: "Error interno del servidor" });
});

app.use("*", (req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

const server = app.listen(PORT, () => {
  console.log(`\n Servidor corriendo en http://localhost:${PORT}`);
  console.log(` API disponible en http://localhost:${PORT}/api`);
  console.log(`\nEndpoints disponibles:`);
  console.log(`   GET/POST/DELETE /api/contacts`);
  console.log(`   GET/POST        /api/events`);
  console.log(`   GET/POST/PUT/DELETE /api/ubicaciones`);
  console.log(`   GET             /api/health`);
  console.log(`   GET             /api/test\n`);
});

gracefulShutdown(server, pool, 'server');
