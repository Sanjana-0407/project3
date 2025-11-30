import React, { useState } from "react";
import "./PageStyles.css";

export default function CropAdvisory() {
  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  const cropData = {
    "Andhra Pradesh": ["Rice", "Maize", "Chili"],
    "Arunachal Pradesh": ["Rice", "Millets", "Vegetables"],
    "Assam": ["Rice", "Tea", "Jute"],
    "Bihar": ["Wheat", "Rice", "Maize"],
    "Chhattisgarh": ["Rice", "Maize", "Pulses"],
    "Goa": ["Rice", "Coconut", "Cashew"],
    "Gujarat": ["Groundnut", "Cotton", "Millets"],
    "Haryana": ["Wheat", "Rice", "Sugarcane"],
    "Himachal Pradesh": ["Apple", "Maize", "Potato"],
    "Jharkhand": ["Rice", "Maize", "Lentils"],
    "Karnataka": ["Ragi", "Groundnut", "Maize"],
    "Kerala": ["Coconut", "Rice", "Rubber"],
    "Madhya Pradesh": ["Wheat", "Soybean", "Maize"],
    "Maharashtra": ["Sugarcane", "Cotton", "Soybean"],
    "Manipur": ["Rice", "Maize", "Vegetables"],
    "Meghalaya": ["Rice", "Potato", "Orange"],
    "Mizoram": ["Rice", "Maize", "Pineapple"],
    "Nagaland": ["Rice", "Maize", "Millets"],
    "Odisha": ["Rice", "Pulses", "Groundnut"],
    "Punjab": ["Wheat", "Rice", "Sugarcane"],
    "Rajasthan": ["Wheat", "Barley", "Mustard"],
    "Sikkim": ["Rice", "Cardamom", "Potato"],
    "Tamil Nadu": ["Rice", "Millets", "Banana"],
    "Telangana": ["Rice", "Maize", "Chili"],
    "Tripura": ["Rice", "Potato", "Vegetables"],
    "Uttar Pradesh": ["Wheat", "Sugarcane", "Rice"],
    "Uttarakhand": ["Wheat", "Rice", "Potato"],
    "West Bengal": ["Rice", "Potato", "Jute"]
  };

  const [selectedState, setSelectedState] = useState("");
  const [crops, setCrops] = useState([]);

  const handleSelect = (e) => {
    const state = e.target.value;
    setSelectedState(state);
    setCrops(cropData[state] || []);
  };

  return (
    <div className="page-container">
      <h2>Crop Advisory</h2>

      <select
        className="select-input"
        value={selectedState}
        onChange={handleSelect}
      >
        <option value="">Select Your State</option>
        {states.sort().map((state) => (
          <option key={state} value={state}>{state}</option>
        ))}
      </select>

      <div className="cards-grid">
        {crops.map((crop, idx) => (
          <div key={idx} className="page-card">
            <span className="card-icon">🌾</span>
            <h3>{crop}</h3>
            <p>Recommended crop for {selectedState}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
