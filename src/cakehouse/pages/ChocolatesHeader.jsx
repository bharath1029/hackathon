import React from 'react';
import { Link } from 'react-router-dom';
import './Chocolates.css';

const Header = () => {
  return (
    <div className='chocolates-navbar'>
      <div className="nav-start-chocolates">
        <img src="../chocolatelogo.jpeg" alt="Cake Logo" />
        <h2><strong>CHOCOLATES</strong></h2>
      </div>

      <div className="nav-mid-chocolates">
        <ul className="nav-list">
          <li><Link to="/">Home</Link></li>

          <li className="dropdown">
            <span className="dropbtn">Dairy Milk</span>
            <div className="dropdown-content">
              <Link to="/chocolates/dairymilk/mini">Mini Packs</Link>
              <Link to="/chocolates/dairymilk/family">Family Packs</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Ferrero Rocher</span>
            <div className="dropdown-content">
              <Link to="/chocolates/ferrero/giftbox">Gift Boxes</Link>
              <Link to="/chocolates/ferrero/collection">Premium Collection</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Assorted Box</span>
            <div className="dropdown-content">
              <Link to="/chocolates/assorted/mixed">Mixed Chocolates</Link>
              <Link to="/chocolates/assorted/nuts">With Nuts</Link>
            </div>
          </li>

          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </div>

      <div className="nav-end-chocolates"></div>
    </div>
  );
};

export default Header;
