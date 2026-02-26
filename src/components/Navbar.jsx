import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'
import logo from '../assets/logo.jpg'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/customers', label: 'Our Clients' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <NavLink to="/" className="nav-logo" onClick={close}>
          <img src={logo} alt="Vishwleeta Logo" />
          <div className="nav-logo-text">
            <span className="name">Vishwleeta Consultancy</span>
            <span className="sub">Services Pvt. Ltd.</span>
          </div>
        </NavLink>

        <ul className="nav-links">
          {links.map(l => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => isActive ? 'active' : ''}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/contact" className={({ isActive }) => `nav-cta${isActive ? ' active' : ''}`}>
              Get In Touch
            </NavLink>
          </li>
        </ul>

        <button className={`hamburger${open ? ' open' : ''}`} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </nav>

      <div className={`mobile-menu${open ? ' open' : ''}`}>
        <button className="mobile-close" onClick={close}><i className="fas fa-times" /></button>
        {links.map(l => (
          <NavLink
            key={l.to} to={l.to} end={l.to === '/'}
            className={({ isActive }) => isActive ? 'active' : ''}
            onClick={close}
          >
            {l.label}
          </NavLink>
        ))}
        <NavLink to="/contact" onClick={close} style={{ color: 'var(--orange)' }}>
          Contact Us
        </NavLink>
      </div>
    </>
  )
}
