import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Login from "./pages/Login";
import AIStudio from "./pages/AIStudio";
import Outfits from "./pages/Outfits";
import FashionBot from "./pages/FashionBot";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Checkout from "./pages/Checkout";
import { useAuth } from "./context/AuthContext";

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <div className="app-shell min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ai-studio" element={<Protected><AIStudio /></Protected>} />
        <Route path="/outfits" element={<Protected><Outfits /></Protected>} />
        <Route path="/bot" element={<Protected><FashionBot /></Protected>} />
        <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
        <Route path="/admin" element={<Protected><Admin /></Protected>} />
        <Route path="/checkout" element={<Protected><Checkout /></Protected>} />
      </Routes>
    </div>
  );
}
