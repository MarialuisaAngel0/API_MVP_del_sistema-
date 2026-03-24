// Validaciones de entrada para citas médicas

function validateCreateAppointment(req, res, next) {
  const { patientName, patientEmail, doctorId, date, reason } = req.body;
  const errors = [];

  if (!patientName || typeof patientName !== "string" || patientName.trim().length < 2)
    errors.push("patientName es requerido (mín. 2 caracteres)");

  if (!patientEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patientEmail))
    errors.push("patientEmail debe ser un correo válido");

  if (!doctorId || typeof doctorId !== "string")
    errors.push("doctorId es requerido");

  if (!date) {
    errors.push("date es requerido (formato ISO 8601: YYYY-MM-DDTHH:mm:ss)");
  } else {
    const parsed = new Date(date);
    if (isNaN(parsed.getTime()))
      errors.push("date no es una fecha válida");
    else if (parsed <= new Date())
      errors.push("date debe ser una fecha futura");
  }

  if (!reason || typeof reason !== "string" || reason.trim().length < 5)
    errors.push("reason es requerido (mín. 5 caracteres)");

  if (errors.length > 0)
    return res.status(400).json({ status: "error", errors });

  next();
}

function validateUpdateStatus(req, res, next) {
  const { status } = req.body;
  const VALID = ["scheduled", "confirmed", "cancelled", "completed"];

  if (!status || !VALID.includes(status))
    return res.status(400).json({
      status: "error",
      errors: [`status inválido. Valores permitidos: ${VALID.join(", ")}`],
    });

  next();
}

module.exports = { validateCreateAppointment, validateUpdateStatus };
