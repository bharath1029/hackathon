// import React from 'react';


// const Footer = () => {
//   return (
//     <footer className="footer">
//       <p className="footer-text">THANK YOU FOR VISITING OUR PAGE</p>
      
//       <a href="https://wa.me/8688536030" className="footer-btn" target="_blank" rel="noopener noreferrer">
        
//         <img src="wicon.jpeg" alt="WhatsApp Icon" className="footer-icon" />
//       </a>

//       <a href="https://www.instagram.com/khammam_cake_house?igsh=MW5raDdnd21idDZwaQ==" className="footer-btn" target="_blank" rel="noopener noreferrer">
       
//         <img src="instaicon.png" alt="Instagram Icon" className="footer-icon" />
//       </a>
//     </footer>
//   );
// };

// export default Footer;

import { FaWhatsapp, FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';
// import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>KHAMMAM CAKE HOUSE</h3>
          <p>Memories forever with gifts, cakes and flowers...</p>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/cakes">Cakes</a></li>
            <li><a href="/bouquets">Bouquets</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>123 Main Street, Khammam</p>
          <p>Phone: +91 9876543210</p>
          <p>Email: info@khammamcakehouse.com</p>
        </div>
        
        <div className="footer-section social-links">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><FaWhatsapp /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Khammam Cake House. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
export default Footer