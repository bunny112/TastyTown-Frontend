import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import Modal from "../components/Model";
import Footer from "../components/Footer";

const MenuPage = ({ searchTerm }) => {
  const { restaurantId } = useParams();
  const { addToCart } = useContext(CartContext);

  const [menu, setMenu] = useState([]);
  const [search] = useState(""); // 🔍 SEARCH STATE
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalItem, setModalItem] = useState(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/menu/${restaurantId}`
        );
        setMenu(Array.isArray(res.data) ? res.data : []);
      } catch {
        setError("Failed to load menu");
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [restaurantId]);

  const handleAddToCart = (item) => {
    addToCart({ ...item, restaurantId });
    setModalItem(item);
  };

  /* 🔍 FILTER MENU BASED ON SEARCH */
  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="status-text">Loading menu...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <div className="menu-page">
      <h1 className="menu-title">🍽️ Menu</h1>

      {filteredMenu.length === 0 ? (
        <p className="status-text">No items found</p>
      ) : (
        <div className="menu-grid">
          {filteredMenu.map((item, index) => (
            <div className="menu-card" key={`${item._id}-${index}`}>
              <img
                src={`${process.env.REACT_APP_API_URL}${item.image}`}
                alt={item.name}
                onError={(e) =>
                  (e.currentTarget.src =
                    "http://localhost:4000/assets/dosa1.jpg")
                }
                className="menu-image"
              />

              <div className="menu-content">
                <h3>{item.name}</h3>
                <p className="price">₹{item.price}</p>

                <p className={`type ${item.type === "veg" ? "veg" : "nonveg"}`}>
                  ● {item.type}
                </p>

                <button
                  className="add-btn"
                  onClick={() => handleAddToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      <Modal show={modalItem !== null} onClose={() => setModalItem(null)}>
        {modalItem && (
          <>
            <img
              src={`${process.env.REACT_APP_API_URL}${modalItem.image}`}
              alt={modalItem.name}
            />
            <h2>✅ Added to Cart!</h2>
            <p>{modalItem.name}</p>
            <p>₹{modalItem.price}</p>
            <p className={modalItem.type === "veg" ? "veg" : "nonveg"}>
              {modalItem.type}
            </p>
          </>
        )}
      </Modal>
      <Footer />
    </div>
  );
};

export default MenuPage;
