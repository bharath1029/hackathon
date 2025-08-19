import React from 'react';
import { Link } from 'react-router-dom';
import './Bouquets.css';

const Header = () => {
  return (
    <div className='bouquets-navbar'>
      <div className="nav-start-bouquets">
        <img src="../bouquetlogo.jpeg" alt="Logo" />
        <h2><strong>BOUQUETS</strong></h2>
      </div>

      <div className="nav-mid-bouquets">
        <ul className="nav-list">
          <li><Link to="/">Home</Link></li>

          <li className="dropdown">
            <span className="dropbtn">Rose</span>
            <div className="dropdown-content">
              <Link to="/bouquets/rose/red">Red Roses</Link>
              <Link to="/bouquets/rose/pink">Pink Roses</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Lily</span>
            <div className="dropdown-content">
              <Link to="/bouquets/lily/white">White Lilies</Link>
              <Link to="/bouquets/lily/mixed">Mixed Lilies</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Tulip</span>
            <div className="dropdown-content">
              <Link to="/bouquets/tulip/yellow">Yellow Tulips</Link>
              <Link to="/bouquets/tulip/variety">Variety Pack</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Mixed</span>
            <div className="dropdown-content">
              <Link to="/bouquets/mixed/combo">Combos</Link>
              <Link to="/bouquets/mixed/designer">Designer</Link>
            </div>
          </li>

          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </div>
      <div className="nav-end-bouquets"></div>
    </div>
  );
};

export default Header;