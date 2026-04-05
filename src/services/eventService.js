import API from "./api";

const getConfig = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return {
    headers: {
      Authorization: `Bearer ${user?.token}`,
    },
  };
};

export const getEvents = () => API.get("/events");
export const getEventById = (id) => API.get(`/events/${id}`, getConfig());
export const createEvent = (data) => API.post("/events", data, getConfig());
export const updateEvent = (id, data) => API.put(`/events/${id}`, data, getConfig());
export const deleteEvent = (id) => API.delete(`/events/${id}`, getConfig());