
require('dotenv').config();

const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');

const doctors = [
  {
    name: 'Dr. Aisha Sharma',
    specialization: 'Cardiologist',
    consultationFee: 800,
    isAvailable: true
  },
  {
    name: 'Dr. Rahul Mehta',
    specialization: 'Dermatologist',
    consultationFee: 600,
    isAvailable: true
  },
  {
    name: 'Dr. Priya Patel',
    specialization: 'Neurologist',
    consultationFee: 1000,
    isAvailable: false
  }
];

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Doctor.deleteMany({});
    await Doctor.insertMany(doctors);

    console.log('Three doctors added successfully');
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
};

seedDoctors();
