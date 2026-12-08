
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

const bookAppointment = async (req, res, next) => {
  try {
    const { doctorId, date, timeSlot, visitType } = req.body;
    const doctor = await Doctor.findById(doctorId);

    if (!doctor || !doctor.isAvailable) {
      return res.status(404).json({ message: 'Doctor unavailable' });
    }

    const appointmentDate = new Date(`${date}T00:00:00.000Z`);

    if (appointmentDate < new Date(new Date().toISOString().slice(0, 10) + 'T00:00:00.000Z')) {
      return res.status(400).json({ message: 'Appointment date cannot be in the past' });
    }

    const fee = visitType === 'video'
      ? Math.round(doctor.consultationFee * 0.8)
      : doctor.consultationFee;

    const appointment = await Appointment.create({
      appointmentNo: `MED${Date.now()}`,
      patientId: req.user._id,
      doctorId,
      date: appointmentDate,
      timeSlot,
      visitType,
      fee
    });

    const populatedAppointment = await appointment.populate('doctorId', 'name specialization');

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment: populatedAppointment
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This doctor already has an appointment in this time slot' });
    }
    next(error);
  }
};

const getMyAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({
      patientId: req.user._id
    }).populate('doctorId', 'name specialization');

    res.json({ appointments });
  } catch (error) {
    next(error);
  }
};

const cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patientId: req.user._id
    });

    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    if (appointment.status !== 'booked') {
      return res.status(400).json({ message: 'Only booked appointments can be cancelled' });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    res.json({ message: 'Appointment cancelled successfully', appointment });
  } catch (error) {
    next(error);
  }
};

const getDoctorAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate('patientId', 'name email')
      .populate('doctorId', 'name specialization')
      .sort({ date: 1 });

    res.json({ appointments });
  } catch (error) {
    next(error);
  }
};

const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowedTransitions = {
      booked: 'checked-in',
      'checked-in': 'in-consultation',
      'in-consultation': 'completed'
    };

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (allowedTransitions[appointment.status] !== status) {
      return res.status(400).json({ message: 'Invalid status transition' });
    }

    appointment.status = status;
    await appointment.save();

    res.json({ message: 'Appointment status updated', appointment });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
  getDoctorAppointments,
  updateAppointmentStatus
};
