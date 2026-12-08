import axios from "axios";

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "/api" });

// "Remember me" keeps the token in localStorage, otherwise it only lives for the browser session.
const KEY = "md-token";
export const getToken = () => localStorage.getItem(KEY) || sessionStorage.getItem(KEY);
export const clearToken = () => {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(KEY);
};
export const setToken = (token, remember) => {
  clearToken();
  (remember ? localStorage : sessionStorage).setItem(KEY, token);
};

api.interceptors.request.use((cfg) => {
  const t = getToken();
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

export const errMsg = (e) => e.response?.data?.message || (e.request ? "Can't reach the server. Is the API running?" : e.message) || "Something went wrong.";
export const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
// Uploaded photos live on the API; starter photos live in the frontend's /public/images.
export const imgUrl = (p) => (p && p.startsWith("/uploads") ? (import.meta.env.VITE_API_ORIGIN || "") + p : p || "/images/cafe.jpg");
export const ORDER_STATUSES = ["Pending", "Preparing", "Out for delivery", "Delivered", "Cancelled"];
