const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/doctorsController");

router.get("/",    ctrl.listDoctors);
router.get("/:id", ctrl.getDoctorById);

module.exports = router;
