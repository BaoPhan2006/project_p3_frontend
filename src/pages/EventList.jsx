import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getEvents, deleteEvent } from "../services/eventService";

export default function EventList() {
  const [events, setEvents] = useState([]);

  const loadEvents = async () => {
    try {
      const res = await getEvents();
      setEvents(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load events");
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteEvent(id);
      alert("Event deleted successfully");
      loadEvents();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="events-container">
      <h2 className="events-title">Event List</h2>

      {events.length === 0 ? (
        <p className="empty-text">No events found</p>
      ) : (
        <div className="event-grid">
          {events.map((event) => (
            <div key={event._id} className="event-card">
              <h3>{event.title}</h3>
              <p><strong>Description:</strong> {event.description}</p>
              <p><strong>Category:</strong> {event.category}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(event.eventDate).toLocaleDateString()}
              </p>
              <p><strong>Capacity:</strong> {event.capacity}</p>
              <p><strong>Price:</strong> ${event.price}</p>

              <div className="event-actions">
                <Link to={`/edit/${event._id}`} className="edit-btn">
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(event._id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}