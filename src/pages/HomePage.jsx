import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const featured = [
    {
      id: "6943e55f37d975f3174b7dea",
      name: "Burger King",
      image: "/assets/burger.jpg",
    },
    {
      id: "6943e55f37d975f3174b7dea",
      name: "Pizza Hut",
      image: "/assets/pizza.jpg",
    },
    {
      id: "6943e55f37d975f3174b7dea",
      name: "Subway",
      image: "/assets/subway.jpg",
    },
    { id: "6943e55f37d975f3174b7dec", name: "KFC", image: "/assets/kfc.jpg" },
    {
      id: "6943e55f37d975f3174b7dec",
      name: "Domino's",
      image: "/assets/dominos.jpg",
    },
    {
      id: "6943e55f37d975f3174b7df0",
      name: "Starbucks",
      image: "/assets/starbucks.jpg",
    },
    {
      id: "6943e55f37d975f3174b7df0",
      name: "Olive Garden",
      image: "/assets/oliva.jpg",
    },
    {
      id: "6943e55f37d975f3174b7df0",
      name: "Barista",
      image: "/assets/barista.jpg",
    },
    {
      id: "6943e55f37d975f3174b7df2",
      name: "Paradise Biryani",
      image: "/assets/starbucks.jpg",
    },
    {
      id: "6943e55f37d975f3174b7dec",
      name: "Domino's",
      image: "/assets/dominos.jpg",
    },
    {
      id: "6943e55f37d975f3174b7df0",
      name: "Starbucks",
      image: "/assets/starbucks.jpg",
    },
    {
      id: "6943e55f37d975f3174b7df0",
      name: "Olive Garden",
      image: "/assets/oliva.jpg",
    },
    {
      id: "6943e55f37d975f3174b7df0",
      name: "Barista",
      image: "/assets/barista.jpg",
    },
    {
      id: "6943e55f37d975f3174b7df2",
      name: "Paradise Biryani",
      image: "/assets/starbucks.jpg",
    },
  ];
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="hero">
        <h1>Welcome to Taste Town 🍽️</h1>
        <p>Discover the best restaurants and order your favorite meals!</p>
        <Link to="/restaurants" className="btn-primary">
          Explore Restaurants
        </Link>
      </section>

      {/* FEATURED RESTAURANTS */}
      <section className="featured-restaurants">
        <h2>🔥 Featured Restaurants</h2>
        <div className="restaurant-grid">
          {featured.map((r, index) => (
            <div
              key={`${r.id}-${index}`}
              className="restaurant-card"
              onClick={() => {
                navigate(`/restaurants`);
              }}
            >
              <img src={r.image} alt={r.name} />
              <h3>{r.name}</h3>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default HomePage;
