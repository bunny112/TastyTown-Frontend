import React, { useState } from "react";
import { placeOrder } from "../api/orderApi";

const OrderForm = () => {
  const [orderData, setOrderData] = useState({
    restaurantId: "",
    menuId: "",
    quantity: 1,
    customerName: "",
    customerPhone: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setOrderData({ ...orderData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔥 Backend expects items array
    const payload = {
      restaurantId: orderData.restaurantId,
      customerName: orderData.customerName,
      customerPhone: orderData.customerPhone,
      items: [
        {
          menuId: orderData.menuId,
          quantity: Number(orderData.quantity),
        },
      ],
    };

    try {
      await placeOrder(payload);
      setMessage("✅ Order placed successfully!");

      setOrderData({
        restaurantId: "",
        menuId: "",
        quantity: 1,
        customerName: "",
        customerPhone: "",
      });
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Order failed");
    }
  };

  return (
    <div className="order-form-container">
      <h2>🍽 Place Order</h2>

      {message && <p className="message">{message}</p>}

      <form onSubmit={handleSubmit} className="order-form">
        <input
          type="text"
          name="restaurantId"
          placeholder="Restaurant ID"
          value={orderData.restaurantId}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="menuId"
          placeholder="Menu ID"
          value={orderData.menuId}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          min="1"
          value={orderData.quantity}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="customerName"
          placeholder="Your Name"
          value={orderData.customerName}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="customerPhone"
          placeholder="Phone Number"
          value={orderData.customerPhone}
          onChange={handleChange}
          required
        />

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
};

export default OrderForm;
