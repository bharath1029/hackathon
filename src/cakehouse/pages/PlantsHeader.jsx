import React from 'react';
import { Link } from 'react-router-dom';
import './Plants.css';

const Header = () => {
  return (
    <div className='plants-navbar'>
      <div className="nav-start-plants">
        <img src="../plantlogo.jpeg" alt="Cake Logo" />
        <h2><strong>PLANTS</strong></h2>
      </div>

      <div className="nav-mid-plants">
        <ul className="nav-list">
          <li><Link to="/">Home</Link></li>

          <li className="dropdown">
            <span className="dropbtn">Lucky Bamboo</span>
            <div className="dropdown-content">
              <Link to="/plants/luckybamboo/tabletop">Tabletop</Link>
              <Link to="/plants/luckybamboo/twisted">Twisted</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Succulents</span>
            <div className="dropdown-content">
              <Link to="/plants/succulents/mini">Mini Pots</Link>
              <Link to="/plants/succulents/arrangements">Arrangements</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Air Purifying</span>
            <div className="dropdown-content">
              <Link to="/plants/airpurifying/indoor">Indoor</Link>
              <Link to="/plants/airpurifying/office">Office Plants</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Money Plants</span>
            <div className="dropdown-content">
              <Link to="/plants/money/vine">Vine Type</Link>
              <Link to="/plants/money/braided">Braided</Link>
            </div>
          </li>

          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </div>

      <div className="nav-end-plants"></div>
    </div>
  );
};

export default Header;
