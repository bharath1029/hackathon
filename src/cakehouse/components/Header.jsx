import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <div className='navbar'>
      <div className="nav-start">
        <img src="../cakelogo.png" alt="Cake Logo" />
        <h2><strong>KHAMMAM CAKE HOUSE</strong></h2>
      </div>
      <div className="nav-mid">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/cakes">Cakes</Link></li>
          <li><Link to="/bouquets">Bouquets</Link></li>
          <li><Link to="/plants">Plants</Link></li>
          <li><Link to="/chocolates">Chocolates</Link></li>
          <li><Link to="/combos">Combos</Link></li>
          <li><Link to="/contact">Contact us</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </div>
      <div className="nav-end">
        {/* Optional button for signup/login */}
      </div>
    </div>
  );
};

export default Header;

