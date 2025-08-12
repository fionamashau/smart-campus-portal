import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./Services.css";

export default function Services() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMaintenanceOpen, setIsMaintenanceOpen] = useState(false);
  const [isAnnouncementsOpen, setIsAnnouncementsOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);

  const location = useLocation();

  // Open correct modal if coming from Dashboard
  useEffect(() => {
    if (location.state?.openModal === "booking") setIsBookingOpen(true);
    if (location.state?.openModal === "maintenance") setIsMaintenanceOpen(true);
    if (location.state?.openModal === "announcements") setIsAnnouncementsOpen(true);
    if (location.state?.openModal === "schedule") setIsScheduleOpen(true);
  }, [location.state]);

  return (
    <div className="services-container">
      {/* Hero Section */}
      <header className="hero">
        <h1>Smart Campus Services</h1>
        <p>Manage bookings, maintenance, announcements, and schedules all in one place.</p>
      </header>

      {/* Services Cards */}
      <div className="services-grid">
        <div className="card" onClick={() => setIsBookingOpen(true)}>
          <h2>Room Booking</h2>
          <p>Reserve classrooms, meeting rooms, or auditoriums.</p>
        </div>

        <div className="card" onClick={() => setIsMaintenanceOpen(true)}>
          <h2>Maintenance Requests</h2>
          <p>Report maintenance issues to campus staff.</p>
        </div>

        <div className="card" onClick={() => setIsAnnouncementsOpen(true)}>
          <h2>Announcements</h2>
          <p>Stay updated with important campus news.</p>
        </div>

        <div className="card" onClick={() => setIsScheduleOpen(true)}>
          <h2>Class Schedule</h2>
          <p>View your upcoming classes and events.</p>
        </div>
      </div>

      {/* Booking Modal */}
      {isBookingOpen && (
        <div className="modal">
          <div className="modal-content">
            <h2>Book a Room</h2>
            <form>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <select>
                <option>Classroom</option>
                <option>Meeting Room</option>
                <option>Auditorium</option>
              </select>
              <input type="date" required />
              <input type="time" required />
              <button type="submit">Submit</button>
              <button type="button" onClick={() => setIsBookingOpen(false)}>Close</button>
            </form>
          </div>
        </div>
      )}

      {/* Maintenance Modal */}
      {isMaintenanceOpen && (
        <div className="modal">
          <div className="modal-content">
            <h2>Submit Maintenance Request</h2>
            <form>
              <input type="text" placeholder="Your Name" required />
              <textarea placeholder="Describe the issue" required></textarea>
              <button type="submit">Submit</button>
              <button type="button" onClick={() => setIsMaintenanceOpen(false)}>Close</button>
            </form>
          </div>
        </div>
      )}

      {/* Announcements Modal */}
      {isAnnouncementsOpen && (
        <div className="modal">
          <div className="modal-content">
            <h2>📢 Announcements</h2>
            <ul>
              <li>Campus reopening ceremony on Aug 10.</li>
              <li>Library will be closed on Aug 15 for maintenance.</li>
              <li>Sports fest registrations open until Aug 12.</li>
            </ul>
            <button type="button" onClick={() => setIsAnnouncementsOpen(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Class Schedule Modal */}
      {isScheduleOpen && (
        <div className="modal">
          <div className="modal-content">
            <h2>📅 Class Schedule</h2>
            <table>
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Time</th>
                  <th>Room</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Web Development</td>
                  <td>10:00 AM</td>
                  <td>Room A1</td>
                </tr>
                <tr>
                  <td>Database Systems</td>
                  <td>12:00 PM</td>
                  <td>Room B2</td>
                </tr>
                <tr>
                  <td>Software Engineering</td>
                  <td>2:00 PM</td>
                  <td>Room C3</td>
                </tr>
              </tbody>
            </table>
            <button type="button" onClick={() => setIsScheduleOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}