import { Link } from 'react-router-dom'
import logo from '../assets/logo.jpg'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src={logo} alt="Logo" />
            <div>
              <span className="fl-name">Vishwleeta Consultancy</span>
              <span className="fl-sub">Services Pvt. Ltd.</span>
            </div>
          </div>
          <p className="footer-desc">
            Empowering businesses across India with expert technology, consulting,
            manpower, and sales solutions since 2010.
          </p>
          <div className="footer-social">
            {[
              ['fab fa-linkedin-in', '#'],
              ['fab fa-twitter', '#'],
              ['fab fa-facebook-f', '#'],
              ['fab fa-instagram', '#'],
              ['fab fa-whatsapp', '#'],
            ].map(([icon, href], i) => (
              <a key={i} href={href} className="social-link" target="_blank" rel="noreferrer">
                <i className={icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <div className="footer-links">
            {[
              ['/', 'Home'],
              ['/about', 'About Us'],
              ['/services', 'Services'],
              ['/testimonials', 'Testimonials'],
              ['/customers', 'Our Clients'],
              ['/contact', 'Contact Us'],
            ].map(([to, label]) => (
              <Link key={to} to={to}>{label}</Link>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Our Services</h4>
          <div className="footer-links">
            {[
              'Technology Consulting',
              'Business Consultancy',
              'Manpower Solutions',
              'Sales Solutions',
              'Process Optimization',
              'Market Expansion',
            ].map(s => (
              <Link key={s} to="/services">{s}</Link>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Contact Info</h4>
          <div className="footer-links">
            <a href="tel:+911234567890"><i className="fas fa-phone" /> +91 12345 67890</a>
            <a href="mailto:info@vishwleeta.com"><i className="fas fa-envelope" /> info@vishwleeta.com</a>
            <a href="#"><i className="fas fa-map-marker-alt" /> Mumbai, Maharashtra</a>
            <a href="#"><i className="fas fa-clock" /> Mon–Fri: 9AM – 6PM</a>
          </div>
        </div>
      </div>

      <div className="footer-tagline">
        <span>Technology</span>
        <span className="dot">•</span>
        <span>Consultancy</span>
        <span className="dot">•</span>
        <span>Manpower</span>
        <span className="dot">•</span>
        <span>Sales Solutions</span>
      </div>

      <div className="footer-bottom">
        <p>© 2025 <span>Vishwleeta Consultancy Services Pvt. Ltd.</span> All Rights Reserved.</p>
        <p className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </p>
      </div>
    </footer>
  )
}
