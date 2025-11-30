import React from "react";
import "./Dashboard.css";

export default function Dashboard({ user }) {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
      caption: "Sowing Seeds of Hope",
    },
    {
      src: "https://www.twl-irrigation.com/wp-content/uploads/2023/03/Irrigation-Field.jpg",
      caption: "Modern Irrigation",
    },
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Farmers_and_Artisans_Market_at_Farmington_-_Michigan.jpg",
      caption: "Farmer’s Market",
    },
    {
      src: "https://www.cyient.com/hubfs/Whitepaper-banner%20%282%29.png",
      caption: "Farming Technology",
    },
    {
      src: "https://www.shutterstock.com/image-photo/lush-rice-paddy-field-neat-260nw-2499404003.jpg",
      caption: "Green Fields",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD3qtyN7yp6ueqVVotylF-8gHGPchv3Lv1jA&s",
      caption: "Organic Vegetables",
    },
    {
      src: "https://kj1bcdn.b-cdn.net/media/97541/smart-agriculture.jpg",
      caption: "Empowering Farmers",
    },
    {
      src: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
      caption: "Harvest Time",
    },
    
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-welcome">
        <h2>Welcome, {user}!</h2>
        <p>Empowering Farmers and Inspiring Society 🌾</p>
      </div>

      <div className="image-grid">
        {images.map((item, idx) => (
          <div key={idx} className="image-card">
            <img src={item.src} alt={item.caption} />
            <div className="caption">{item.caption}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
