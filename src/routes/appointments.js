const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/appointmentsController");
const { validateCreateAppointment, validateUpdateStatus } = require("../middleware/validation");

router.post(  "/",            validateCreateAppointment, ctrl.createAppointment);
router.get(   "/",                                       ctrl.listAppointments);
router.get(   "/:id",                                    ctrl.getAppointmentById);
router.patch( "/:id/status",  validateUpdateStatus,      ctrl.updateAppointmentStatus);
router.delete("/:id",                                    ctrl.cancelAppointment);

module.exports = router;
