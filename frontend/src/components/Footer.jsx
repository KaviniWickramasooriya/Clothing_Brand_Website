import { Link } from 'react-router-dom';
import { Mail, Phone, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          {/* ADDED: Image Logo instead of text */}
          <img 
            src="https://z-cdn-media.chatglm.cn/files/12fe0c90-202a-4830-a28b-03e4298253ad.jpg?auth_key=1886376192-e0292a6d5e764a31b7dc31dc65d47ecb-0-88a2a34a2a5d527c7a922f50b4a769de" 
            alt="Diorá Logo" 
            className="footer-logo-img"
          />
          <p>Defining modern luxury through minimalist design, sustainable practices, and uncompromising quality.</p>
          <div className="footer-newsletter">
            <input type="email" placeholder="Your email address" className="footer-input" />
            <button className="footer-subscribe">Subscribe</button>
          </div>
        </div>

        <div className="footer-col">
          <h4>Customer Care</h4>
          <ul>
            <li><Link to="/shop">Shop All</Link></li>
            <li><a href="#">Shipping & Returns</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>The House</h4>
          <ul>
            <li><Link to="/about">Our Story</Link></li>
            <li><a href="#">Sustainability</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Diorá. All Rights Reserved.</p>
        <div className="footer-socials">
          <a href="mailto:contact@diora.com" aria-label="Email"><Mail size={18} /></a>
          <a href="tel:+1234567890" aria-label="Phone"><Phone size={18} /></a>
          <a href="#" aria-label="Website"><Globe size={18} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;