import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <h1>Smart Campus</h1>
      <div>
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/login">Login</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
}
