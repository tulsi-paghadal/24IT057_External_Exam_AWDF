
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const API = import.meta.env.VITE_API_URL;

const DoctorPanel = () => {
  const { token } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API}/appointments/doctor/all`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to load appointments');

      setAppointments(data.appointments || []);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [token]);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API}/appointments/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Status update failed');

      setAppointments(prev =>
        prev.map(item => item._id === id ? data.appointment : item)
      );
      fetchAppointments();
    } catch (err) {
      setError(err.message);
    }
  };

  const nextStatus = {
    booked: 'checked-in',
    'checked-in': 'in-consultation',
    'in-consultation': 'completed'
  };

  if (loading) return <h2>Loading appointments...</h2>;

  return (
    <div className="page-container">
      <h1>Doctor Panel</h1>
      <p>Manage patient appointments and consultation status.</p>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {appointments.length === 0 ? (
        <p>No appointments available.</p>
      ) : (
        appointments.map(item => (
          <div className="appointment-card" key={item._id}>
            <h3>{item.appointmentNo}</h3>
            <p>Patient: {item.patientId?.name}</p>
            <p>Email: {item.patientId?.email}</p>
            <p>Doctor: {item.doctorId?.name}</p>
            <p>Date: {new Date(item.date).toLocaleDateString('en-GB')}</p>
            <p>Time: {item.timeSlot}</p>
            <p>Visit: {item.visitType}</p>
            <p>Fee: ₹{item.fee}</p>
            <p>Status: <strong>{item.status}</strong></p>

            {nextStatus[item.status] && (
              <button onClick={() => updateStatus(item._id, nextStatus[item.status])}>
                Mark as {nextStatus[item.status]}
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default DoctorPanel;
