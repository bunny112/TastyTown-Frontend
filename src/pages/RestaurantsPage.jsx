import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const RestaurantsPage = ({ searchTerm }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRestaurants = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/restaurants`
        );
        // Add additional fields dynamically for demo
        const enriched = res.data.map((r) => ({
          ...r,
          distance: (Math.random() * 10 + 1).toFixed(1), // 1-10 km
          deliveryTime: `${Math.floor(Math.random() * 30 + 20)} mins`, // 20-50 mins
          offers: Math.random() > 0.5 ? "10% off | Use ZOM10" : "Free Delivery",
          ratingCategory:
            r.rating >= 4.5 ? "Good" : r.rating >= 3.5 ? "Average" : "Poor",
        }));
        setRestaurants(enriched);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch restaurants");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  return (
    <div className="restaurants-page">
      <h1 className="page-title">🍽️ Taste Town Restaurants</h1>
      {loading && <p className="status-text">Loading restaurants...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && restaurants.length === 0 && (
        <p className="status-text">No restaurants found</p>
      )}
      <div className="restaurants-grid">
        {restaurants
          .filter((r) =>
            r.name.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .map((r) => (
            <div className="restaurant-card" key={r._id}>
              <img
                src={`${process.env.REACT_APP_API_URL}${r.image}`}
                alt={r.name}
                className="restaurant-image"
                onError={(e) => {
                  e.target.src =
                    "https://tasty-town-backend-2.onrender.com/uploads/burger.jpg";
                }}
              />

              <div className="card-content">
                <h3 className="restaurant-name">{r.name}</h3>

                <div className="rating-distance">
                  <span className={`rating ${r.ratingCategory?.toLowerCase()}`}>
                    ⭐ {r.rating} ({r.ratingCategory})
                  </span>
                  <span className="distance">{r.distance} km away</span>
                </div>

                <p className="cuisine">
                  🍴{" "}
                  {Array.isArray(r.cuisine) ? r.cuisine.join(", ") : r.cuisine}
                </p>

                {r.offers && <p className="offers">🔥 {r.offers}</p>}

                <p className="delivery-time">⏱ Delivery in {r.deliveryTime}</p>

                <Link to={`/menu/${r._id}`} className="menu-btn">
                  View Menu →
                </Link>
              </div>
            </div>
          ))}
      </div>
      <Footer />;
    </div>
  );
};

export default RestaurantsPage;
