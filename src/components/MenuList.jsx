import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const MenuPage = () => {
  const { id } = useParams(); // restaurantId
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/menu/${id}`);
        setMenu(res.data);
      } catch (err) {
        console.error("Menu fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [id]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="menu-page">
      <h1>🍕 Menu</h1>

      {menu.length === 0 ? (
        <p>No menu items found</p>
      ) : (
        <div className="menu-grid">
          {menu.map((item) => (
            <div key={item._id} className="menu-card">
              <img
                src={`${process.env.REACT_APP_API_URL}/uploads/${item.image}`}
                alt={item.name}
                onError={(e) =>
                  (e.target.src = `${process.env.REACT_APP_API_URL}/uploads/pizza.jpg`)
                }
              />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <p>{item.type}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuPage;
