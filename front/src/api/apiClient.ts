import axios from "axios";
import useAuthStore from "../store/useAuthStore";

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: { "Content-Type": "application/json" },
});

// Attach token dynamically before each request
// api.interceptors.request.use((config) => {
//     const token = (useAuthStore.getState() as { token?: string }).token;
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//     return config;
// });


api.interceptors.request.use((config) => {
    // const token = localStorage.getItem("token");
    const token = (useAuthStore.getState() as { token?: string }).token;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    console.log("Attaching token to request:", token);
    return config;
});

export default api;