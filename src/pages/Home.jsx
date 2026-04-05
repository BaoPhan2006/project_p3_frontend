import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <h1>Event Management System</h1>
      <p>Manage your events easily and efficiently.</p>

      <Link to="/events" className="primary-btn">
        View Events
      </Link>
    </div>
  );
}