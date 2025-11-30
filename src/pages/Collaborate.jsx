import React, { useState } from "react";
import "./PageStyles.css";

export default function Collaborate() {
  const projects = [
    { title: "Soil Health Research", desc: "Join a project to test and improve soil fertility." },
    { title: "Organic Farming Workshop", desc: "Assist local farmers with organic farming methods." },
    { title: "Water Conservation Initiative", desc: "Help optimize irrigation techniques in villages." },
  ];

  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="page-container">
      <h2>Collaborate with Farmers</h2>
      <div className="cards-grid">
        {projects.map((p, idx) => (
          <div key={idx} className="page-card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <button className="card-btn" onClick={() => setActiveProject(p)}>
              Join Project
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {activeProject && (
        <div className="modal-overlay" onClick={() => setActiveProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{activeProject.title}</h3>
            <p>{activeProject.desc}</p>
            <p>
              {/* Example form or call to action */}
              To join, contact: <strong>farmerconnect@example.com</strong>
            </p>
            <button className="card-btn" onClick={() => setActiveProject(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
