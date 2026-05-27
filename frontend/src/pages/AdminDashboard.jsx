import { Link } from 'react-router-dom';
import { clearAuth, getAuth } from '../utils/auth';

const AdminDashboard = () => {
  const { user } = getAuth();

  const handleLogout = () => {
    clearAuth();
    window.location.href = '/login';
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user?.name}</p>
        </div>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>

      <div className="dashboard-content">
        <section className="glass-card" style={{ padding: '24px' }}>
          <h2 style={{ marginBottom: '16px' }}>Department Panels</h2>
          <div className="admin-grid">
            <Link className="admin-panel-link" to="/warden/dashboard">
              <strong>Warden Panel</strong>
              <span>Hostel rooms, allotments, fines, complaints, feedback</span>
            </Link>
            <Link className="admin-panel-link" to="/librarian/dashboard">
              <strong>Librarian Panel</strong>
              <span>Library complaints, fines, feedback</span>
            </Link>
            <Link className="admin-panel-link" to="/teacher/dashboard">
              <strong>Teacher Panel</strong>
              <span>Academic complaints, fines, feedback</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
