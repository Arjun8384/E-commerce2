import '../index.css';
import inst from '../assets/instagram.png';
import link from '../assets/Linkedin.png';
import tweet from '../assets/Twitter.png';
import face from '../assets/facebook.png';
import pint from '../assets/pinterest.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { faMapMarker } from '@fortawesome/free-solid-svg-icons';

function EndFoot() {
  return (
         <footer className="footer">
      <div className="footer-top">
        {/* Column 1: About + Social */}
        <div className="footer-column">
          <p>
        Welcome to Yaantra, your go-to destination for trendy and affordable fashion. Discover the latest in men’s and women’s clothing, from everyday essentials to seasonal must-haves. We blend comfort with style to help you express yourself confidently. Shop with ease and upgrade your wardrobe with our handpicked collections today!
          </p>
          <div className="social-icons">
            <img id="inst" src={tweet}></img>
            <img id="inst" src={inst}></img>
            <img id="inst" src={link}></img>
            <img id="inst" src={face}></img>
            <img id="inst" src={pint}></img>
          </div>
        </div>

        {/* Column 2: Online Shopping */}
        <div className="footer-column">
          <h4>ONLINE SHOPPING</h4>
          <ul>
            <li>Men's T-Shirts</li>
            <li>Women's Wear</li>
            <li>Winter Collections</li>
            <li>Hooded T-Shirts</li>
            <li>Streetwear Collections</li>
          </ul>
        </div>

        {/* Column 3: Customer Policies */}
        <div className="footer-column">
          <h4>CUSTOMER POLICIES</h4>
          <ul>
            <li>About Us</li>
            <li>Terms & Conditions</li>
            <li>Shipping & Returns Policy</li>
            <li>Cancellation & Refund Policy</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Column 4: Store Info */}
        <div className="footer-column">
          <h4>STORE INFORMATION</h4>
          <ul>
            <li><FontAwesomeIcon icon={faMapMarker} /> Lorem Ipsum is simply dummy address text...</li>
            <li><FontAwesomeIcon icon={faPhone} /> Call Us: 1234567890</li>
            <li><FontAwesomeIcon icon={faEnvelope} /> Email Us: info@yourmail.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        ©2025-26 Powered By R team
      </div>
    </footer>
  )
}

export default EndFoot
