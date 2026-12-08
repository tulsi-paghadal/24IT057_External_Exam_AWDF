
const express = require('express');
const router = express.Router();

const {
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
  getDoctorAppointments,
  updateAppointmentStatus
} = require('../controllers/appointmentController');

const { authGuard, authorize } = require('../middleware/auth');
const validateAppointment = require('../middleware/validateAppointment');

router.post('/', authGuard, authorize('patient'), validateAppointment, bookAppointment);
router.get('/my', authGuard, authorize('patient'), getMyAppointments);
router.patch('/:id/cancel', authGuard, authorize('patient'), cancelAppointment);

router.get('/doctor/all', authGuard, authorize('doctor'), getDoctorAppointments);
router.patch('/:id/status', authGuard, authorize('doctor'), updateAppointmentStatus);

module.exports = router;
