// In-memory store (MVP - sin base de datos)
const { v4: uuidv4 } = require("uuid");

const doctors = [
  { id: "doc-001", name: "Dra. Ana López",    specialty: "Medicina General", available: true },
  { id: "doc-002", name: "Dr. Carlos Méndez", specialty: "Cardiología",       available: true },
  { id: "doc-003", name: "Dra. María Torres", specialty: "Pediatría",          available: true },
];

const appointments = [];

const VALID_STATUSES = ["scheduled", "confirmed", "cancelled", "completed"];

module.exports = { doctors, appointments, VALID_STATUSES, uuidv4 };
