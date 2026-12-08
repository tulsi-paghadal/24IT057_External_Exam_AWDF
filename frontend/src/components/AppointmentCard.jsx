
const statusColors = {
  booked: '#2563eb',
  'checked-in': '#0d9488',
  'in-consultation': '#f97316',
  completed: '#16a34a',
  cancelled: '#6b7280',
};

const AppointmentCard = ({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
}) => {
  const formattedDate = new Date(date).toLocaleDateString('en-GB');

  return (
    <div className="appointment-card">
      <h3>Appointment: {appointmentNo}</h3>

      <p>Doctor: {doctorName}</p>
      <p>Date: {formattedDate}</p>
      <p>Time: {timeSlot}</p>
      <p>Visit Type: {visitType}</p>
      <p>Fee: ₹{fee}</p>

      <span
        className="status-badge"
        style={{
          backgroundColor: statusColors[status] || '#6b7280',
          color: '#fff',
          padding: '5px 12px',
          borderRadius: '20px',
        }}
      >
        {status}
      </span>

      {visitType === 'video' && (
        <span className="video-tag"> VIDEO </span>
      )}

      {status === 'booked' && (
        <button onClick={() => onCancel(appointmentNo)}>
          Cancel
        </button>
      )}
    </div>
  );
};

export default AppointmentCard;
