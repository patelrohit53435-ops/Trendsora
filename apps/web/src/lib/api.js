// Base URL of the backend server. Leave it empty to use the same origin
// (Vercel rewrites /api and /uploads to the API service). Set VITE_API_URL
// only when the API is on a different origin.
export const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

// Base URL of the JSON API.
export const API = `${API_URL}/api`;

// Base URL of the auth routes.
export const AUTH_API = `${API}/auth`;

// Turn a stored image value into a usable URL.
// Old images use /uploads/... paths. New images use full Blob URLs.
export const imageUrl = (image) => {
  if (!image) return "";
  if (/^https?:\/\//.test(image)) return image;
  return `${API_URL}${image}`;
};
