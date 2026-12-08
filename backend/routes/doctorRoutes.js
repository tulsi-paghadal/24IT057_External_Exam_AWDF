
const express = require('express');
const router = express.Router();

const {
  getDoctors,
  createDoctor
} = require('../controllers/doctorController');

const { authGuard, authorize } = require('../middleware/auth');

router.get('/', getDoctors);
router.post('/', authGuard, authorize('doctor'), createDoctor);
router.get('/test', (req, res) => {
  res.json({ message: 'Doctor API working' });
});

module.exports = router;
