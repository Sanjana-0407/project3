import React, { useState } from "react";
import "./PageStyles.css";

export default function MarketPrices() {
  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  const priceData = {
    "Andhra Pradesh": { Tomato: 34, Potato: 20, Rice: 45 },
    "Arunachal Pradesh": { Rice: 40, Maize: 25, Vegetables: 30 },
    "Assam": { Rice: 38, Tea: 120, Jute: 50 },
    "Bihar": { Wheat: 25, Rice: 40, Maize: 22 },
    "Chhattisgarh": { Rice: 35, Maize: 20, Pulses: 45 },
    "Goa": { Rice: 42, Coconut: 60, Cashew: 120 },
    "Gujarat": { Groundnut: 90, Cotton: 180, Millets: 30 },
    "Haryana": { Wheat: 28, Rice: 42, Sugarcane: 25 },
    "Himachal Pradesh": { Apple: 200, Maize: 30, Potato: 25 },
    "Jharkhand": { Rice: 36, Maize: 22, Lentils: 45 },
    "Karnataka": { Ragi: 50, Maize: 28, Groundnut: 90 },
    "Kerala": { Coconut: 60, Rice: 42, Rubber: 150 },
    "Madhya Pradesh": { Wheat: 26, Soybean: 55, Maize: 28 },
    "Maharashtra": { Sugarcane: 30, Cotton: 180, Soybean: 55 },
    "Manipur": { Rice: 38, Maize: 25, Vegetables: 32 },
    "Meghalaya": { Rice: 40, Potato: 22, Orange: 60 },
    "Mizoram": { Rice: 42, Maize: 25, Pineapple: 50 },
    "Nagaland": { Rice: 40, Maize: 24, Millets: 35 },
    "Odisha": { Rice: 36, Pulses: 45, Groundnut: 88 },
    "Punjab": { Wheat: 25, Rice: 42, Sugarcane: 28 },
    "Rajasthan": { Wheat: 27, Barley: 35, Mustard: 70 },
    "Sikkim": { Rice: 42, Cardamom: 150, Potato: 28 },
    "Tamil Nadu": { Rice: 40, Millets: 35, Banana: 25 },
    "Telangana": { Rice: 38, Maize: 28, Chili: 45 },
    "Tripura": { Rice: 40, Potato: 22, Vegetables: 30 },
    "Uttar Pradesh": { Wheat: 25, Sugarcane: 28, Rice: 42 },
    "Uttarakhand": { Wheat: 28, Rice: 40, Potato: 25 },
    "West Bengal": { Rice: 38, Potato: 22, Jute: 50 }
  };

  const [selectedState, setSelectedState] = useState("");
  const [prices, setPrices] = useState({});

  const handleSelect = (e) => {
    const state = e.target.value;
    setSelectedState(state);
    setPrices(priceData[state] || {});
  };

  return (
    <div className="page-container">
      <h2>Market Prices</h2>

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
        {Object.entries(prices).map(([crop, price], idx) => (
          <div key={idx} className="page-card">
            <span className="card-icon">📈</span>
            <h3>{crop}</h3>
            <p>₹{price} / kg</p>
          </div>
        ))}
      </div>
    </div>
  );
}
