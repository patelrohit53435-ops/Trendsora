// Base URL of the backend server. Set VITE_API_URL in .env for each environment.
export const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

// Base URL of the JSON API.
export const API = `${API_URL}/api`;
