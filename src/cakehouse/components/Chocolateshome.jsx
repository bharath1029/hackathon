import React from "react";


const Chocolateshome = () => {
  const chocolates = [
    {
      title: "DAIRY MILK PACK",
      text: "Classic Taste",
      image: "dairymilkchocolates.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "FERRERO ROCHER",
      text: "Luxury Delight",
      image: "ferrerorocherchocolates.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "ASSORTED BOX",
      text: "Variety Pack",
      image: "assortedbox.jpeg",
      link: "#",
      btntitle: "View Now"
    },
    {
      title: "COMBOS",
      text: "Variety of Tastes",
      image: "chocolatecombos.jpeg",
      link: "#",
      btntitle: "View Now"
    },
  ];

  return (
    <>
    

      <div className="chocolate-section">
        <h2 style={{
          backgroundColor: '#ebc9b5ec',
          marginBottom: "0px",
          padding: '0px 0px 0px 25px'
        }}>
          <strong>CHOCOLATES</strong>
        </h2>

        <div className="chocolate-container">
          {chocolates.map((item, index) => (
            <div className="chocolate-card" key={index}>
              <img src={item.image} className="chocolate-img-top" alt={item.title} />
              <div className="chocolate-body">
                <h5 className="chocolate-title">{item.title}</h5>
                <p className="chocolate-text">{item.text}</p>
                <a href={item.link} className="btn">{item.btntitle}</a>
              </div>
            </div>
          ))}
        </div>
      </div>

     
    </>
  );
};

export default Chocolateshome;
