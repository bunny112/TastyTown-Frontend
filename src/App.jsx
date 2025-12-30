import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import RestaurantsPage from "./pages/RestaurantsPage";
import MenuPage from "./pages/MenuPage";
import OrdersPage from "./pages/OrdersPage";
import CartPage from "./pages/cartPage";
import ProfilePage from "./pages/ProfilePage";
import AdminOrders from "./pages/AdminOrders";
import AdminUsers from "./pages/AdminUsers";

import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import AdminRoute from "./components/AdminRoute";

import { CartProvider } from "./context/CartContext";

import "./App.css";
import ProtectedRoute from "./components/PrivateRoute";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  console.log("API URL:", process.env.REACT_APP_API_URL);

  return (
    <CartProvider>
      <Router>
        <Navbar onSearch={setSearchTerm} />

        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/menu/:restaurantId" element={<MenuPage />} />

          {/* ADMIN ROUTES */}
          <Route
            path="/admin/orders"
            element={
              <AdminRoute>
                <AdminOrders />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <AdminUsers />
              </AdminRoute>
            }
          />

          {/* PRIVATE ROUTES */}
          <Route
            path="/restaurants"
            element={
              <ProtectedRoute>
                <RestaurantsPage searchTerm={searchTerm} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/menu/:restaurantId"
            element={
              <ProtectedRoute>
                <MenuPage searchTerm={searchTerm} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cart"
            element={
              <PrivateRoute>
                <CartPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <PrivateRoute>
                <OrdersPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <ProfilePage />
              </PrivateRoute>
            }
          />

          {/* 404 PAGE */}
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
