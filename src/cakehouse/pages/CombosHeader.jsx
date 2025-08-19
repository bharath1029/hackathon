import React from 'react';
import { Link } from 'react-router-dom';
import './Combos.css';

const Header = () => {
  return (
    <div className='combos-navbar'>
      <div className="nav-start-combos">
        <img src="../cakelogo.png" alt="Cake Logo" />
        <h2><strong>COMBOS</strong></h2>
      </div>

      <div className="nav-mid-combos">
        <ul className="nav-list">
          <li><Link to="/">Home</Link></li>

          <li className="dropdown">
            <span className="dropbtn">Cake & Roses</span>
            <div className="dropdown-content">
              <Link to="/combos/cakeroses/valentine">Valentine Combo</Link>
              <Link to="/combos/cakeroses/surprise">Surprise Combo</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Chocolates & Flowers</span>
            <div className="dropdown-content">
              <Link to="/combos/chocoflowers/love">Love Combo</Link>
              <Link to="/combos/chocoflowers/friends">Friends Combo</Link>
            </div>
          </li>
          <li className="dropdown">
            <span className="dropbtn">Plant & Teddy</span>
            <div className="dropdown-content">
              <Link to="/combos/plantteddy/desk">Desk Combo</Link>
              <Link to="/combos/plantteddy/kids">Kids Combo</Link>
            </div>
          </li>

          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </div>

      <div className="nav-end-combos"></div>
    </div>
  );
};

export default Header;
