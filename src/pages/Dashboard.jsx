import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const goToServices = (modal) => {
    navigate("/services", { state: { openModal: modal } });
  };

  return (
    <div className="dashboard-container">
      {/* Welcome Banner */}
      <header className="dashboard-header">
        <h1>Welcome Back, User!</h1>
        <p>Here’s what’s happening in your campus today.</p>
      </header>

      {/* Quick Stats */}
      <section className="stats-section">
        <div className="stat-card bookings" onClick={() => goToServices("booking")}>
          <h2>12</h2>
          <p>Room Bookings</p>
        </div>
        <div className="stat-card maintenance" onClick={() => goToServices("maintenance")}>
          <h2>5</h2>
          <p>Maintenance Requests</p>
        </div>
        <div className="stat-card announcements" onClick={() => goToServices("announcements")}>
          <h2>3</h2>
          <p>New Announcements</p>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="activity-section">
        <h2>📋 Recent Activity</h2>
        <ul>
          <li>Room A1 booked for Web Development class</li>
          <li>Maintenance request: Projector in Room C3</li>
          <li>Announcement: Library closed on Aug 15</li>
        </ul>
      </section>
    </div>
  );
}