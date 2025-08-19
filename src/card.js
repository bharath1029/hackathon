import React from 'react';
import './Card.css'; 
function Card({ img, title, button }) {
  return (
    <div className="main-container">
      <div className="container">
        <img className="img" src={img} alt={title} />
        <p className="title">{title}</p>
        <button className="btn">{button}</button>
      </div>
    </div>
  );
}

export default Card;