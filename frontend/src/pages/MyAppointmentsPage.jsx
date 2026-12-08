
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppointmentCard from '../components/AppointmentCard';

const MyAppointmentsPage = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('All');
  const [type, setType] = useState('All');

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/appointments/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.status === 401) {
          logout();
          navigate('/');
          return;
        }

        if (!response.ok) {
          throw new Error('Unable to load your appointments. Please try again.');
        }

        setAppointments(data.appointments || []);
      } catch (err) {
        setError('Unable to load your appointments. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [token, logout, navigate]);

  const handleCancel = async (appointmentNo) => {
    const appointment = appointments.find(
      (item) => item.appointmentNo === appointmentNo
    );

    if (!appointment) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/appointments/${appointment._id}/cancel`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Cancellation failed');
      }

      setAppointments((prev) =>
        prev.map((item) =>
          item._id === appointment._id
            ? { ...item, ...(data.appointment || data) }
            : item
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredAppointments = appointments.filter(
    (a) =>
      (status === 'All' || a.status === status) &&
      (type === 'All' || a.visitType === type)
  );

  if (loading) return <p>Loading appointments...</p>;

  return (
    <div>
      <h1>My Appointments</h1>

      {error && <p>{error}</p>}

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="All">All Status</option>
        <option value="booked">Booked</option>
        <option value="checked-in">Checked-in</option>
        <option value="in-consultation">In-consultation</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="All">All Visit Types</option>
        <option value="in-person">In-person</option>
        <option value="video">Video</option>
      </select>

      {filteredAppointments.map((a) => (
        <AppointmentCard
          key={a._id}
          appointmentNo={a.appointmentNo}
          doctorName={a.doctorId?.name || 'Doctor'}
          date={a.date}
          timeSlot={a.timeSlot}
          visitType={a.visitType}
          status={a.status}
          fee={a.fee}
          onCancel={handleCancel}
        />
      ))}

      {filteredAppointments.length === 0 && (
        <p>No appointments found.</p>
      )}
    </div>
  );
};

export default MyAppointmentsPage;
