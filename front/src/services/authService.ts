
import api from "../api/apiClient";

// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

// --- Auth Services ---
export const login = (data: any) => api.post("/login", data);
export const register = (data: any) => api.post("/register", data);
export const getUser = () => api.get("/user");
export const logout = () => api.post("/logout");

export default api;
