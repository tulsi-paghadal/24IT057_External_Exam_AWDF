
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const BookAppointmentPage = () => {
  const { token } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [doctor, setDoctor] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [visitType, setVisitType] = useState('in-person');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '12:00', '12:30',
  ];

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/doctors`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load doctors');
        }

        setDoctors(Array.isArray(data) ? data : data.doctors || []);
      } catch (error) {
        setMessage(error.message);
      }
    };

    fetchDoctors();
  }, []);

  const selectedDoctor = doctors.find(
    (item) => item._id === doctor
  );

  const payableFee = selectedDoctor
    ? visitType === 'video'
      ? Math.round(selectedDoctor.consultationFee * 0.8)
      : selectedDoctor.consultationFee
    : 0;

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/appointments`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            doctorId: doctor,
            date,
            timeSlot,
            visitType,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Booking failed');
      }

      setMessage(`Appointment booked! Number: ${data.appointment.appointmentNo}`);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-page">
      <h1>Book Appointment</h1>

      <form onSubmit={handleBooking}>
        <label>Select Doctor</label>
        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
          required
        >
          <option value="">Choose a doctor</option>
          {doctors.filter((item) => item.isAvailable).map((item) => (
            <option key={item._id} value={item._id}>
              {item.name} - {item.specialization} (₹{item.consultationFee})
            </option>
          ))}
        </select>

        <label>Select Date</label>
        <input
          type="date"
          value={date}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label>Select Time Slot</label>
        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
          required
        >
          <option value="">Choose a time</option>
          {timeSlots.map((slot) => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </select>

        <label>Visit Type</label>
        <select
          value={visitType}
          onChange={(e) => setVisitType(e.target.value)}
        >
          <option value="in-person">In-person</option>
          <option value="video">Video</option>
        </select>

        <h3>Payable fee: ₹{payableFee}</h3>

        <button type="submit" disabled={loading}>
          {loading ? 'Booking...' : 'Book Appointment'}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default BookAppointmentPage;
