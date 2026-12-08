
const Doctor = require('../models/Doctor');

const getDoctors = async (req, res, next) => {
  try {
    const doctors = await Doctor.find().sort({ name: 1 });
    res.json({ doctors });
  } catch (error) {
    next(error);
  }
};

const createDoctor = async (req, res, next) => {
  try {
    const { name, specialization, consultationFee, isAvailable } = req.body;

    const doctor = await Doctor.create({
      name,
      specialization,
      consultationFee,
      isAvailable
    });

    res.status(201).json({
      message: 'Doctor created successfully',
      doctor
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDoctors, createDoctor };
