import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import Footer from "../components/Footer";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  const fetchOrders = useCallback(async () => {
    const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/orders`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setOrders(res.data);
  }, [token]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateStatus = async (id, status) => {
    await axios.put(
      `${process.env.REACT_APP_API_URL}/api/orders/${id}/status`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status } : o)));
  };

  const totalAmount = (items) =>
    items.reduce(
      (sum, i) => sum + (i.menuId?.price || i.price) * i.quantity,
      0
    );

  return (
    <div className="admin-orders">
      <h1>👑 Admin – Orders Control</h1>

      {orders.length === 0 && <p>No orders found</p>}

      {orders.map((o) => (
        <div className="order-card" key={o._id}>
          <div className="order-header">
            <b>{o.userId?.name}</b>
            <span className={`status ${o.status}`}>{o.status}</span>
          </div>

          {o.items.map((i) => (
            <div className="order-item" key={i._id}>
              <p>
                {i.menuId?.name} – ₹{i.menuId?.price} × {i.quantity}
              </p>
            </div>
          ))}

          <h3>Total: ₹{totalAmount(o.items)}</h3>

          {/* ADMIN ONLY ACTIONS */}
          {o.status === "Pending" && (
            <button onClick={() => updateStatus(o._id, "Approved")}>
              ✅ Approve
            </button>
          )}

          {o.status === "Approved" && (
            <button onClick={() => updateStatus(o._id, "Delivered")}>
              🚚 Deliver
            </button>
          )}
        </div>
      ))}
      <Footer />
    </div>
  );
};

export default AdminOrders;
