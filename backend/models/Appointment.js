
const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  appointmentNo: {
    type: String,
    required: true,
    unique: true
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  timeSlot: {
    type: String,
    required: true
  },
  visitType: {
    type: String,
    enum: ['in-person', 'video'],
    required: true
  },
  fee: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['booked', 'checked-in', 'in-consultation', 'completed', 'cancelled'],
    default: 'booked'
  }
}, { timestamps: true });

appointmentSchema.index(
  { doctorId: 1, date: 1, timeSlot: 1 },
  { unique: true }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
