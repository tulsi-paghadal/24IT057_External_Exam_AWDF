
const validateAppointment = (req, res, next) => {
  const { doctorId, date, timeSlot, visitType } = req.body;

  if (!doctorId || !date || !timeSlot || !visitType) {
    return res.status(400).json({
      message: 'All appointment fields are required'
    });
  }

  if (!['in-person', 'video'].includes(visitType)) {
    return res.status(400).json({
      message: 'Invalid visit type'
    });
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      Number.isNaN(Date.parse(`${date}T00:00:00.000Z`)) ||
      new Date(`${date}T00:00:00.000Z`).toISOString().slice(0, 10) !== date) {
    return res.status(400).json({
      message: 'Invalid appointment date'
    });
  }

  next();
};

module.exports = validateAppointment;
