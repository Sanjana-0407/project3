import React, { useState } from "react";
import "./PageStyles.css";

export default function Marketplace() {
  const products = [
    { title: "Organic Mangoes", price: "₹90/kg", location: "Rajahmundry" },
    { title: "Fresh Tomatoes", price: "₹34/kg", location: "Guntur" },
    { title: "Organic Turmeric", price: "₹120/kg", location: "Erode" },
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="page-container">
      <h2>Farm-to-Consumer Marketplace</h2>
      <div className="cards-grid">
        {products.map((p, idx) => (
          <div key={idx} className="page-card">
            <h3>{p.title}</h3>
            <p>Price: {p.price}</p>
            <p>Location: {p.location}</p>
            <button className="card-btn" onClick={() => setSelectedProduct(p)}>
              Order
            </button>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedProduct.title}</h3>
            <p>Price: {selectedProduct.price}</p>
            <p>Location: {selectedProduct.location}</p>
            <p>Contact Seller: <strong>seller@agriconnect.com</strong></p>
            <button className="card-btn" onClick={() => setSelectedProduct(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
