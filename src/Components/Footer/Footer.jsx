import React from 'react'
import './Footer.css'
import footer_logo from '../Pics/logo_big.png'
import instagram_icon from '../Pics/instagram_icon.png'
import pintester_icon from '../Pics/pintester_icon.png'
import whatsapp_icon from '../Pics/whatsapp_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={footer_logo} alt="footer logo"/>
        <p>Narendra Garments</p>
      </div>

      <div className="footer-details">
        <div className="footer-info-block">
          <h4>Visit Our Store</h4>
          <p>AB Road, Ruthiyai</p>
          <p>District: Mandsaur</p>
          <p>Pin Code: 473110</p>
        </div>

        <div className="footer-info-block">
          <h4>About Us</h4>
          <p>Premium clothing and fashion wear for men, women and kids.</p>
          <p>Fresh arrivals, quality fabric, and stylish collections all year round.</p>
        </div>

        <div className="footer-info-block">
          <h4>Contact</h4>
          <p>Phone: +91 98765 43210</p>
          <p>Email: support@narendragarments.com</p>
          <p>Timing: Mon-Sat 10:00 AM to 8:00 PM</p>
        </div>
      </div>

      <ul className="footer-links">
        <li>Company</li>
        <li>Products</li>
        <li>Store</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <div className="footer-social-icon">
        <div className="footer-icons-container">
          <img src={instagram_icon} alt="Instagram"/>
        </div>
        <div className="footer-icons-container">
          <img src={pintester_icon} alt="Pinterest"/>
        </div>
        <div className="footer-icons-container">
          <img src={whatsapp_icon} alt="WhatsApp"/>
        </div>
      </div>

      <div className="footer-copyright">
        <hr />
        <p>Copyright @ 2023 - All Rights Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
