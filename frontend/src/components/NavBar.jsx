
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavBar = () => {
  const { token, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <h2>MediSlot</h2>

      {token && (
        <div className="nav-links">
          <Link to="/book">Book Appointment</Link>
          <Link to="/my-appointments">My Appointments</Link>

          {role === 'doctor' && (
            <Link to="/doctor">Doctor Panel</Link>
          )}

          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
