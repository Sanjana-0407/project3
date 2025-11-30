import React from "react";

export default function Stories() {
  const storiesData = [
    {
      id: 1,
      title: "Farmer Income Doubled with Organic Farming",
      description:
        "A farmer from Maharashtra increased his income by switching to organic and sustainable farming methods...",
      link: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2146942&reg=3&lang=2",
    },
    {
      id: 2,
      title: "Government Support Helps Small Farmers",
      description:
        "Central government schemes are helping small and marginal farmers improve productivity and reduce risk...",
      link: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012&reg=3&lang=2",
    },
    {
      id: 3,
      title: "Young Farmers Adopting Smart Farming",
      description:
        "Youth in rural India are using smart irrigation and modern tools to boost crop production and save resources...",
      link: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1848720&reg=3&lang=2",
    },
  ];

  return (
    <div className="page-container">
      <h2>Farmer Success Stories</h2>

      <div className="stories-grid">
        {storiesData.map((story) => (
          <div key={story.id} className="story-card">
            <h3>{story.title}</h3>
            <p>{story.description}</p>

            {/* Read More → opens real source in new tab */}
            <a
              href={story.link}
              target="_blank"
              rel="noopener noreferrer"
              className="read-more-btn"
            >
              Read More
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
