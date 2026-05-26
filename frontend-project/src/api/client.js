import axios from "axios";

const api = axios.create({
  // Use Vite proxy so browser requests go to the Vite origin (5173),
  // and Vite forwards them to the backend.
  baseURL: "/api",
  withCredentials: true,
});

export default api;
