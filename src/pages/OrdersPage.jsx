import React, { useEffect, useState } from "react";
import { getMyOrders } from "../api/orderApi";
import { cancelOrder } from "../api/orderApi";
import Footer from "../components/Footer";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getMyOrders();

        // ✅ totalPrice calculate
        const ordersWithTotal = res.data.map((order) => {
          const totalPrice = order.items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );
          return { ...order, totalPrice };
        });

        setOrders(ordersWithTotal);
      } catch (err) {
        setError("Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);
  const handleCancel = async (orderId) => {
    try {
      await cancelOrder(orderId);
      // Refresh orders
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: "Cancelled" } : o))
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to cancel order");
    }
  };

  if (loading) return <p className="loading">Loading orders...</p>;
  if (error) return <p className="error">{error}</p>;
  if (orders.length === 0) return <p className="empty">No orders found</p>;

  return (
    <div className="orders-page">
      <h1>📦 My Orders</h1>

      <div className="orders-list">
        {orders.map((order) => (
          <div key={order._id} className="order-card">
            {/* HEADER */}
            <div className="order-header">
              <span className="restaurant">{order.restaurantId?.name}</span>
              <span className={`status ${order.status.toLowerCase()}`}>
                {order.status}
              </span>
            </div>

            <p className="total">Total: ₹{order.totalPrice}</p>

            {/* TIMELINE */}
            <div className="timeline">
              <span className={order.status !== "Pending" ? "done" : "active"}>
                Pending
              </span>
              <span
                className={
                  order.status === "Approved" || order.status === "Delivered"
                    ? "done"
                    : ""
                }
              >
                Approved
              </span>
              <span className={order.status === "Delivered" ? "done" : ""}>
                Delivered
              </span>
            </div>

            {/* ITEMS */}
            <ul className="items">
              {order.items.map((item, index) => (
                <li key={index}>
                  <img
                    src={
                      item.menuId?.image
                        ? `${process.env.REACT_APP_API_URL}${item.menuId.image}`
                        : `${process.env.REACT_APP_API_URL}/assets/kfc.jpg`
                    }
                    alt={item.name}
                    onError={(e) =>
                      (e.target.src = `${process.env.REACT_APP_API_URL}/assets/kfc.jpg`)
                    }
                  />

                  <span>
                    {item.name} × {item.quantity}
                  </span>
                </li>
              ))}
            </ul>

            {/* CANCEL */}
            {order.status === "Pending" && (
              <button
                className="cancel-btn"
                onClick={() => handleCancel(order._id)}
              >
                Cancel Order
              </button>
            )}
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default OrdersPage;
