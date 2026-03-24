const { appointments, doctors, uuidv4 } = require("../models/store");

// POST /api/appointments
function createAppointment(req, res) {
  const { patientName, patientEmail, doctorId, date, reason } = req.body;

  const doctor = doctors.find((d) => d.id === doctorId);
  if (!doctor)
    return res.status(404).json({ status: "error", message: `Doctor con id '${doctorId}' no encontrado` });

  if (!doctor.available)
    return res.status(409).json({ status: "error", message: "El doctor no está disponible actualmente" });

  const appointment = {
    id: uuidv4(),
    patientName: patientName.trim(),
    patientEmail: patientEmail.toLowerCase().trim(),
    doctorId,
    doctorName: doctor.name,
    specialty: doctor.specialty,
    date: new Date(date).toISOString(),
    reason: reason.trim(),
    status: "scheduled",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  appointments.push(appointment);
  return res.status(201).json({ status: "success", data: appointment });
}

// GET /api/appointments/:id
function getAppointmentById(req, res) {
  const { id } = req.params;
  const appointment = appointments.find((a) => a.id === id);

  if (!appointment)
    return res.status(404).json({ status: "error", message: `Cita con id '${id}' no encontrada` });

  return res.json({ status: "success", data: appointment });
}

// GET /api/appointments
function listAppointments(req, res) {
  const { patientEmail, status, doctorId } = req.query;
  let result = [...appointments];

  if (patientEmail) result = result.filter((a) => a.patientEmail === patientEmail.toLowerCase());
  if (status)       result = result.filter((a) => a.status === status);
  if (doctorId)     result = result.filter((a) => a.doctorId === doctorId);

  return res.json({ status: "success", total: result.length, data: result });
}

// PATCH /api/appointments/:id/status
function updateAppointmentStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;

  const index = appointments.findIndex((a) => a.id === id);
  if (index === -1)
    return res.status(404).json({ status: "error", message: `Cita con id '${id}' no encontrada` });

  const current = appointments[index].status;

  // Reglas de negocio para transiciones de estado
  const forbidden = { completed: ["scheduled", "confirmed"], cancelled: ["scheduled", "confirmed", "completed"] };
  if (forbidden[current] && !forbidden[current].includes(status))
    return res.status(409).json({
      status: "error",
      message: `No se puede cambiar de '${current}' a '${status}'`,
    });

  appointments[index].status = status;
  appointments[index].updatedAt = new Date().toISOString();

  return res.json({ status: "success", data: appointments[index] });
}

// DELETE /api/appointments/:id  (cancela la cita)
function cancelAppointment(req, res) {
  const { id } = req.params;
  const index = appointments.findIndex((a) => a.id === id);

  if (index === -1)
    return res.status(404).json({ status: "error", message: `Cita con id '${id}' no encontrada` });

  if (appointments[index].status === "completed")
    return res.status(409).json({ status: "error", message: "No se puede cancelar una cita ya completada" });

  appointments[index].status = "cancelled";
  appointments[index].updatedAt = new Date().toISOString();

  return res.json({ status: "success", message: "Cita cancelada exitosamente", data: appointments[index] });
}

module.exports = { createAppointment, getAppointmentById, listAppointments, updateAppointmentStatus, cancelAppointment };
