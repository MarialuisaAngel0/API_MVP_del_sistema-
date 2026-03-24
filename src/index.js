const express = require("express");
const cors    = require("cors");

const appointmentsRouter = require("./routes/appointments");
const doctorsRouter      = require("./routes/doctors");

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Manejo de JSON mal formado
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed")
    return res.status(400).json({ status: "error", message: "JSON inválido en el cuerpo de la solicitud" });
  next(err);
});

// ── Rutas ─────────────────────────────────────────────────────────────────────
app.use("/api/appointments", appointmentsRouter);
app.use("/api/doctors",      doctorsRouter);

// Health check
app.get("/health", (req, res) =>
  res.json({ status: "ok", service: "medical-appointments-api", version: "1.0.0", timestamp: new Date().toISOString() })
);

// Root
app.get("/", (req, res) =>
  res.json({
    message: "Medical Appointments API",
    version: "1.0.0",
    endpoints: {
      health:       "GET  /health",
      doctors:      "GET  /api/doctors",
      appointments: [
        "POST   /api/appointments",
        "GET    /api/appointments",
        "GET    /api/appointments/:id",
        "PATCH  /api/appointments/:id/status",
        "DELETE /api/appointments/:id",
      ],
    },
  })
);

// 404 genérico
app.use((req, res) =>
  res.status(404).json({ status: "error", message: `Ruta '${req.originalUrl}' no encontrada` })
);

// Error handler global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ status: "error", message: "Error interno del servidor" });
});

app.listen(PORT, () => {
  console.log(`✅  Medical Appointments API corriendo en http://localhost:${PORT}`);
  console.log(`📋  Endpoints disponibles:`);
  console.log(`    GET  /health`);
  console.log(`    GET  /api/doctors`);
  console.log(`    POST /api/appointments`);
  console.log(`    GET  /api/appointments`);
  console.log(`    GET  /api/appointments/:id`);
  console.log(`    PATCH /api/appointments/:id/status`);
  console.log(`    DELETE /api/appointments/:id`);
});

module.exports = app;
