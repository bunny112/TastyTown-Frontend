import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../api/orderApi";
import Footer from "../components/Footer";

const CartPage = () => {
  const { cart, increaseQty, decreaseQty, removeItem } =
    useContext(CartContext);

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [address, setAddress] = useState("");

  const GST_PERCENT = 5;
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const gstAmount = (subtotal * GST_PERCENT) / 100;
  const grandTotal = subtotal + gstAmount;

  const handlePlaceOrder = async () => {
    if (!address) {
      alert("Please enter delivery address");
      return;
    }

    setLoading(true);

    const payload = {
      restaurantId: cart[0]?.restaurantId,
      customerName: "Rakesh",
      customerPhone: "9999999999",
      deliveryAddress: address,
      items: cart.map((i) => ({
        menuId: i._id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      })),
      totalAmount: grandTotal,
    };

    try {
      await placeOrder(payload);
      alert("✅ Order placed successfully!");
      navigate("/orders");
    } catch (err) {
      setError("Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-page">
      <h2 className="cart-title">🛒 Your Cart</h2>

      <div className="cart-container">
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item._id}>
              <img
                src={`${process.env.REACT_APP_API_URL}${item.image}`}
                alt={item.name}
              />

              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>

                <div className="qty-controls">
                  <button onClick={() => decreaseQty(item._id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item._id)}>+</button>
                </div>
              </div>

              <div className="cart-right">
                <p className="item-total">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  className="remove-btn"
                  onClick={() => removeItem(item._id)}
                >
                  ✖
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Delivery Address</h3>
          <textarea
            placeholder="Enter delivery address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <h3>Bill Details</h3>
          <div className="bill-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="bill-row">
            <span>GST (5%)</span>
            <span>₹{gstAmount.toFixed(2)}</span>
          </div>

          <div className="bill-row total">
            <span>Total</span>
            <span>₹{grandTotal.toFixed(2)}</span>
          </div>

          {error && <p className="error-text">{error}</p>}

          <button onClick={handlePlaceOrder} disabled={loading}>
            {loading ? "Placing..." : "Place Order"}
          </button>
        </div>
      </div>

      <div className="sticky-checkout">
        <span>Total: ₹{grandTotal.toFixed(2)}</span>
        <button onClick={handlePlaceOrder} disabled={loading}>
          {loading ? "Placing..." : "Place Order"}
        </button>
      </div>
      <Footer />
    </div>
  );
};

export default CartPage;
