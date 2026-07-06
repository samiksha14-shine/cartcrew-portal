import axios from "axios";

const api = axios.create({
  baseURL: "https://pidilite.cartcrew.in/",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;