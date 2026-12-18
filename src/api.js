import axios from "axios";

const api = axios.create({
  
  baseURL: `${import.meta.env.VITE_API_URL}`,
  // baseURL: 'https://serverside.kocart.online',
  // baseURL: 'http://localhost:5001',
  withCredentials: true,
});

export default api;
