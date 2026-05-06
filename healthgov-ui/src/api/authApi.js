import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:9091/healthGov"
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const login = (data) => API.post("/login", data);
export const register = (data) => API.post("/citizenRegister", data);
export const generateOtp = (email) =>
  API.post(`/forgotPassword/otp?email=${email}`);
export const resetPassword = (data) =>
  API.put("/forgotPassword/reset", data);

export default API;
