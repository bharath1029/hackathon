import React from 'react';
import { Link } from 'react-router-dom';
import './Chocolates.css'


const Header = () => {
  return (
    <div className='cakes-navbar'>
      <div className="nav-start-cakes">
        <img src="../cakelogo.png" alt="Cake Logo" />
        <h2><strong>CAKES</strong></h2>
      </div>

      <div className="nav-mid-cakes">
        <ul className="nav-list">
          <li><Link to="/">Home</Link></li>

          {/* Main categories as top-level items with dropdowns */}
          <li className="dropdown">
            <span className="dropbtn">Anniversary</span>
            <div className="dropdown-content">
              <Link to="/cakes/anniversary/best">Best Sellers</Link>
              <Link to="/cakes/anniversary/designer">Designer Cakes</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Birthday</span>
            <div className="dropdown-content">
              <Link to="/cakes/birthday/best">Best Sellers</Link>
              <Link to="/cakes/birthday/custom">Custom Cakes</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Marriage</span>
            <div className="dropdown-content">
              <Link to="/cakes/marriage/luxury">Luxury Cakes</Link>
              <Link to="/cakes/marriage/themes">Theme Cakes</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Party</span>
            <div className="dropdown-content">
              <Link to="/cakes/party/kids">Kids Cakes</Link>
              <Link to="/cakes/party/adults">Adult Cakes</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Fondant</span>
            <div className="dropdown-content">
              <Link to="/cakes/fondant/custom">Custom Fondant</Link>
              <Link to="/cakes/fondant/classic">Classic Fondant</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Semi-Fondant</span>
            <div className="dropdown-content">
              <Link to="/cakes/semifondant/fresh">Fresh Cream</Link>
              <Link to="/cakes/semifondant/fruit">Fruit Toppings</Link>
            </div>
          </li>

          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </div>

      <div className="nav-end-cakes"></div>
    </div>
  );
};

export default Header;
