import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEventById, updateEvent } from "../services/eventService";

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [capacity, setCapacity] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const res = await getEventById(id);
        const event = res.data;

        setTitle(event.title || "");
        setDescription(event.description || "");
        setCategory(event.category || "");
        setLocation(event.location || "");
        setEventDate(
          event.eventDate ? new Date(event.eventDate).toISOString().split("T")[0] : ""
        );
        setCapacity(event.capacity || "");
        setPrice(event.price || "");
      } catch (error) {
        console.error(error);
        alert(error.response?.data?.message || "Failed to load event");
      }
    };

    loadEvent();
  }, [id]);

  const handleUpdate = async () => {
    try {
      await updateEvent(id, {
        title,
        description,
        category,
        location,
        eventDate,
        capacity: Number(capacity),
        price: Number(price),
      });

      alert("Event updated successfully");
      navigate("/events");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="page">
      <div className="form-box">
        <h2>Edit Event</h2>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          type="date"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
        />

        <input
          type="number"
          placeholder="Capacity"
          value={capacity}
          min="0"
          onChange={(e) => setCapacity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          min="0"
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={handleUpdate} className="submit-btn">
          Update Event
        </button>
      </div>
    </div>
  );
}