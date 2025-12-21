import React, { useContext, useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Navbar = ({ onSearch }) => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const isAdmin = storedUser?.role === "admin";
  const { cart } = useContext(CartContext);
  const location = useLocation();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const user = storedUser;

  const showSearch =
    location.pathname === "/restaurants" ||
    location.pathname.startsWith("/menu");

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    onSearch && onSearch(e.target.value);
  };

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/register");
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <Link to="/">
            <img src="/assets/logo.png" alt="Taste Town" className="logo-img" />
          </Link>
          <Link to="/" className="logo-text">
            Taste <span>Town</span>
          </Link>
        </div>

        {showSearch && (
          <div
            className={`navbar-center ${
              mobileSearchOpen || !isMobile ? "active" : ""
            }`}
          >
            <input
              type="text"
              placeholder="Search restaurants..."
              value={search}
              onChange={handleSearch}
            />
          </div>
        )}

        <div className="navbar-right">
          {!isMobile && user && (
            <>
              <Link to="/restaurants">Restaurants</Link>
              <Link to="/cart">Cart ({cart.length})</Link>

              {/* ✅ ADMIN LINKS — PROFILE BAYATA */}
              {isAdmin && (
                <>
                  <Link to="/admin/orders">👑 Admin Orders</Link>
                  <Link to="/admin/users">Users</Link>
                </>
              )}

              {/* 👤 PROFILE DROPDOWN */}
              <div className={`profile ${profileOpen ? "open" : ""}`}>
                <span
                  className="username"
                  onClick={() => setProfileOpen(!profileOpen)}
                  style={{ cursor: "pointer" }}
                >
                  👤 {user.name}
                </span>

                {profileOpen && (
                  <div className="dropdown">
                    <Link to="/profile">My Profile</Link>
                    <Link to="/orders">Orders</Link>
                    <button className="logoutBtn" onClick={logoutHandler}>
                      Logout
                    </button>
                    {isAdmin && (
                      <>
                        <Link to="/admin/orders">Admin Orders</Link>
                        <Link to="/admin/users">Users</Link>
                      </>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          {!isMobile && !user && (
            <>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
            </>
          )}

          {showSearch && isMobile && (
            <span
              className="search-icon"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            >
              🔍
            </span>
          )}

          {isMobile && (
            <span className="hamburger" onClick={() => setMobileMenuOpen(true)}>
              ☰
            </span>
          )}
        </div>
      </nav>

      {/* 📱 MOBILE MENU */}
      <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
        <span className="close-btn" onClick={() => setMobileMenuOpen(false)}>
          &times;
        </span>

        {user && (
          <>
            <Link to="/restaurants" onClick={() => setMobileMenuOpen(false)}>
              Restaurants
            </Link>
            <Link to="/cart" onClick={() => setMobileMenuOpen(false)}>
              Cart ({cart.length})
            </Link>

            <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>
              My Profile
            </Link>
            <Link to="/orders" onClick={() => setMobileMenuOpen(false)}>
              Orders
            </Link>

            {isAdmin && (
              <>
                <Link
                  to="/admin/orders"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin Orders
                </Link>
                <Link to="/admin/users" onClick={() => setMobileMenuOpen(true)}>
                  Users
                </Link>
              </>
            )}

            <button
              onClick={() => {
                logoutHandler();
                setMobileMenuOpen(false);
              }}
            >
              Logout
            </button>
          </>
        )}

        {!user && (
          <>
            <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
              Register
            </Link>
            <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
              Login
            </Link>
          </>
        )}
      </div>
    </>
  );
};

export default Navbar;
