import axios from "axios";

export const API_URLS = "http://localhost:8082/api/v1";

const api = axios.create({
  baseURL: API_URLS,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;