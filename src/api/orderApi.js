import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:4000/api/orders" });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`; // ✅ exact spelling
  return req;
});

export const placeOrder = (data) => API.post("/", data);
export const getMyOrders = () => API.get("/my");
export const getAllOrders = () => API.get("/");
export const cancelOrder = (orderId) => API.put(`/${orderId}/cancel`);
export const updateOrderStatus = (id, status) => API.put(`/${id}/status`, { status });

