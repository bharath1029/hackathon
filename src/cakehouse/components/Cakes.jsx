import React from "react";
import Header from "../components/Header"; 
import Footer from "../components/Footer"; 

const Cakes = () => {
  const cakes = [
    {
      title: "EGG LESS CAKES",
      text: "EGG LESS CAKES",
      image: "egglesscakes.jpeg",
      link: "cakes.html",
      btntitle: "View Now"
    },
    {
      title: "COOL CAKES",
      text: "COOL CAKES",
      image: "coolcakes.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "CHOCOLATE CAKES",
      text: "CHOCOLATE CAKES",
      image: "cake.jpeg",
      link: "",
      btntitle: "View Now"
    },
    {
      title: "FRUIT CAKES",
      text: "CAKES DECORATED WITH FRUITS",
      image: "fruitcakes.jpeg",
      link: "",
      btntitle: "View Now"
    },
  ];

  return (
    <>
      <Header />

      <div className="cakes-section">
        <h2 style={{ backgroundColor: '#ebfff8', marginBottom: "0px", padding: '0px 0px 0px 25px' }}>
          <strong>CAKES</strong>
        </h2>

        <div className="cake-container">
          {cakes.map((cake, index) => (
            <div className="cake-card" key={index}>
              <img src={cake.image} className="cake-img-top" alt={cake.title} />
              <div className="cake-body">
                <h5 className="cake-title">{cake.title}</h5>
                <p className="cake-text">{cake.text}</p>
                <a href={cake.link} className="btn">
                  {cake.btntitle}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Cakes;
