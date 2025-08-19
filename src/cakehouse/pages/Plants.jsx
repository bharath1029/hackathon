import React from "react";
import Header from "./PlantsHeader";
import Footer from "../components/Footer"; 
import './Plants.css'

const Plants = () => {
  const plants = [
    {
      title: "LUCKY BAMBOO",
      text: "Good Luck Plant",
      image: "luckybamboo.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "SUCCULENTS",
      text: "Low Maintenance",
      image: "succulents.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "AIR PURIFYING",
      text: "Clean Air Indoors",
      image: "airpurifying.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "MONEY PLANTS",
      text: "Purifies Air Indoors",
      image: "moneyplants.jpeg",
      link: "#",
      btntitle: "View Now"
    },
  ];

  return (
    <>
      <Header />

      <div className="plant-section">
        <h2 style={{
          backgroundColor: '#c5fcac',
          marginBottom: "0px",
          padding: '0px 0px 0px 25px'
        }}>
          <strong>PLANTS</strong>
        </h2>

        <div className="plant-container">
          {plants.map((item, index) => (
            <div className="plant-card" key={index}>
              <img src={item.image} className="plant-img-top" alt={item.title} />
              <div className="plant-body">
                <h5 className="plant-title">{item.title}</h5>
                <p className="plant-text">{item.text}</p>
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

export default Plants;
