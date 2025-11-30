import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import Collaborate from "./pages/Collaborate";
import Donate from "./pages/Donate";
import Marketplace from "./pages/Marketplace";
import Stories from "./pages/Stories";
import CropAdvisory from "./pages/CropAdvisory";
import MarketPrices from "./pages/MarketPrices";
import Forum from "./pages/Forum";

function App() {
  const [user, setUser] = useState(null);

  // Login, logout, and update user functions
  const handleLogin = (username) => setUser(username);
  const handleLogout = () => setUser(null);
  const handleUpdateUser = (newUsername) => setUser(newUsername);

  return (
    <Router>
      {/* Navbar always visible */}
      <Navbar user={user} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />

      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element={user ? <Navigate to="/dashboard" /> : <LoginPage onLogin={handleLogin} />}
        />

        {/* Protected routes */}
        <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/" />} />
        <Route path="/crop-advisory" element={user ? <CropAdvisory /> : <Navigate to="/" />} />
        <Route path="/market-prices" element={user ? <MarketPrices /> : <Navigate to="/" />} />
        <Route path="/forum" element={user ? <Forum /> : <Navigate to="/" />} />
        <Route path="/collaborate" element={user ? <Collaborate /> : <Navigate to="/" />} />
        <Route path="/donate" element={user ? <Donate /> : <Navigate to="/" />} />
        <Route path="/marketplace" element={user ? <Marketplace /> : <Navigate to="/" />} />
        <Route path="/stories" element={user ? <Stories /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
