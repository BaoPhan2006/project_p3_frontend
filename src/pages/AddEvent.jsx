import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createEvent } from "../services/eventService";

export default function AddEvent() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [capacity, setCapacity] = useState("");
  const [price, setPrice] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      await createEvent({
        title,
        description,
        category,
        location,
        eventDate,
        capacity: Number(capacity),
        price: Number(price),
      });

      alert("Event created successfully");
      navigate("/events");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Create failed");
    }
  };

  return (
    <div className="page">
      <div className="form-box">
        <h2>Add Event</h2>

        <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)}/>
        <input type="text" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
        <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
        <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
        <input type="number" placeholder="Capacity" value={capacity} min="0" onChange={(e) => setCapacity(e.target.value)} />
        <input type="number" placeholder="Price" value={price} min="0" onChange={(e) => setPrice(e.target.value)} />

        <button onClick={handleSubmit} className="submit-btn">
          Add Event
        </button>
      </div>
    </div>
  );
}