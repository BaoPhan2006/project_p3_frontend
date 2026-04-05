import axios from "axios";

const API = axios.create({
  baseURL: "https://project-p3-backend.onrender.com/api",
});

export default API;