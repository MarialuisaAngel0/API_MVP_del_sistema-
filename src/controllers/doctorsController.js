const { doctors } = require("../models/store");

// GET /api/doctors
function listDoctors(req, res) {
  const { specialty } = req.query;
  let result = [...doctors];

  if (specialty)
    result = result.filter((d) =>
      d.specialty.toLowerCase().includes(specialty.toLowerCase())
    );

  return res.json({ status: "success", total: result.length, data: result });
}

// GET /api/doctors/:id
function getDoctorById(req, res) {
  const doctor = doctors.find((d) => d.id === req.params.id);
  if (!doctor)
    return res.status(404).json({ status: "error", message: `Doctor con id '${req.params.id}' no encontrado` });

  return res.json({ status: "success", data: doctor });
}

module.exports = { listDoctors, getDoctorById };
