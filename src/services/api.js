import axios from "axios";

const rawBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:8080";
const normalizedBaseUrl = rawBaseUrl.replace(/\/v1\/api\/?$/, "");

const api = axios.create({
  baseURL: `${normalizedBaseUrl}/v1/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const registerUser = (payload) => api.post("/users/register", payload);
export const loginUser = (payload) => api.post("/users/login", payload);
export const logoutUser = () => api.post("/users/logout");

export const getUsers = () => api.get("/users");
export const getUserById = (id) => api.get(`/users/${id}`);
export const createUser = (payload) => api.post("/users", payload);
export const deleteUser = (id) => api.delete(`/users/${id}`);

export const getBooks = () => api.get("/books");
export const getBookById = (id) => api.get(`/books/${id}`);
export const createBook = (payload) => api.post("/books", payload);
export const deleteBook = (id) => api.delete(`/books/${id}`);

export default api;
