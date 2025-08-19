import React from "react";
import Header from "./CombosHeader";
import Footer from "../components/Footer"; 
import './Combos.css'

const Combos = () => {
  const combos = [
    {
      title: "CAKE & ROSES",
      text: "Perfect for Birthdays",
      image: "combos1.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "CHOCOLATE & FLOWERS",
      text: "Sweet Romance",
      image: "combos3.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "PLANT & TEDDY",
      text: "Cute and Green",
      image: "combos2.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "OTHER COMBOS",
      text: "Customized Combos",
      image: "combos.jpeg",
      link: "#",
      btntitle: "View Now"
    },
  ];

  return (
    <>
      <Header />

      <div className="combo-section">
        <h2 style={{
          marginBottom: "0px",
          padding: '0px 0px 0px 25px',
          backgroundColor: '#ffe7e0'
        }}>
          <strong>COMBOS</strong>
        </h2>

        <div className="combo-container">
          {combos.map((item, index) => (
            <div className="combo-card" key={index}>
              <img src={item.image} className="combo-img-top" alt={item.title} />
              <div className="combo-body">
                <h5 className="combo-title">{item.title}</h5>
                <p className="combo-text">{item.text}</p>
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

export default Combos;
