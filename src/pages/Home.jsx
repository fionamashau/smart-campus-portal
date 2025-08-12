import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Hero Section */}
      <header className="home-hero">
        <h1>Welcome to Smart Campus Portal</h1>
        <p>Your one-stop platform for all campus services.</p>
        <button className="hero-btn" onClick={() => navigate("/services")}>
          Explore Services
        </button>
      </header>

      {/* Quick Links / Features */}
      <section className="quick-links">
        <h2>Campus Services</h2>
        <div className="links-grid">
          <div className="link-card">
            <h3>Room Booking</h3>
            <p>Reserve classrooms and meeting spaces easily.</p>
          </div>
          <div className="link-card">
            <h3>Maintenance</h3>
            <p>Report and track maintenance issues.</p>
          </div>
          <div className="link-card">
            <h3>Announcements</h3>
            <p>Stay updated with important campus news.</p>
          </div>
          <div className="link-card">
            <h3>Class Schedule</h3>
            <p>Check your upcoming classes and events.</p>
          </div>
        </div>
      </section>

      {/* Latest Announcements Preview */}
      <section className="latest-announcements">
        <h2>📢 Latest Announcements</h2>
        <ul>
          <li>Campus reopening ceremony on Aug 10.</li>
          <li>Library closed on Aug 15 for maintenance.</li>
          <li>Sports fest registrations open until Aug 12.</li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <p>© 2025 Smart Campus Portal | Contact: info@smartcampus.com</p>
      </footer>
    </div>
  );
}
