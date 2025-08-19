import React from "react";
import Header from "../components/Header"; 
import Footer from "../components/Footer"; 

const Bouquets = () => {
  const bouquets = [
    {
      title: "ROSE BOUQUETS",
      text: "Fresh Red Roses",
      image: "roseflowerbouquets.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "LILY BOUQUETS",
      text: "Elegant Lilies",
      image: "lillyflowerbouquets.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "TULIP BOUQUETS",
      text: "Colorful Surprise",
      image: "tulipflowerbouquets.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "MIXED FLOWERS",
      text: "Combos of Flowers",
      image: "bouquet.jpeg",
      link: "#",
      btntitle: "View Now"
    },
  ];

  return (
    <>
      <Header />

      <div className="BOUQUET-section">
        <h2 style={{ backgroundColor: '#fad4e7', marginBottom: "0px", padding: '0px 0px 0px 25px' }}>
          <strong>BOUQUETS</strong>
        </h2>
        <div className="bouquet-container">
          {bouquets.map((item, index) => (
            <div className="bouquet-card" key={index}>
              <img src={item.image} className="bouquet-img-top" alt={item.title} />
              <div className="bouquet-body">
                <h5 className="bouquet-title">{item.title}</h5>
                <p className="bouquet-text">{item.text}</p>
                <a href={item.link} className="btn">{item.btntitle}</a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Bouquets;
