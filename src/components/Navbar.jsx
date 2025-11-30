import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ user, onLogout }) {
  const [showSettings, setShowSettings] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    username: user,
    email: "",
    location: "",
  });

  const handleSave = () => {
    localStorage.setItem("userProfile", JSON.stringify(formData));
    setShowModal(false);
    alert("✅ Profile updated successfully!");
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-logo">AgriConnect</div>

        {user && (
          <div className="navbar-right">
            <nav className="nav-links">
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/crop-advisory">Crop Advisory</Link>
              <Link to="/market-prices">Market Prices</Link>
              <Link to="/collaborate">Collaborate</Link>
              <Link to="/donate">Donate</Link>
              <Link to="/marketplace">Marketplace</Link>
              <Link to="/stories">Stories</Link>
            </nav>

            <div
              className="profile-section"
              onClick={() => setShowSettings((prev) => !prev)}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="Profile"
                className="profile-logo"
              />
              <span className="username">{user}</span>
            </div>

            {showSettings && (
              <div className="settings-dropdown">
                <button
                  className="dropdown-item"
                  onClick={() => {
                    setShowModal(true);
                    setShowSettings(false);
                  }}
                >
                  Edit Profile
                </button>

                <div className="dropdown-item">
                  <label htmlFor="language" className="language-label">
                    Language:
                  </label>
                  <select id="language" className="language-selector">
                    <option value="en">English</option>
                    <option value="hi">Hindi</option>
                    <option value="te">Telugu</option>
                    <option value="ta">Tamil</option>
                    <option value="bn">Bengali</option>
                    <option value="mr">Marathi</option>
                    <option value="ml">Malayalam</option>
                    <option value="gu">Gujarati</option>
                    <option value="kn">Kannada</option>
                  </select>
                </div>

                <button onClick={onLogout} className="dropdown-item logout-btn">
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Canva-style modal for editing profile */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Profile</h3>

            <div className="modal-field">
              <label>Username</label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
              />
            </div>

            <div className="modal-field">
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="modal-field">
              <label>Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
              />
            </div>

            <div className="modal-buttons">
              <button onClick={handleSave} className="save-btn">
                Save
              </button>
              <button onClick={() => setShowModal(false)} className="cancel-btn">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
