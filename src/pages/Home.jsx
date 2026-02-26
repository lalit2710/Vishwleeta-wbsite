import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import useReveal from '../hooks/useReveal'
import logo from '../assets/logo.jpg'
import './Home.css'

const services = [
  { icon: 'fas fa-laptop-code', color: 'ib-red', title: 'Technology Consulting', desc: 'Digital transformation, cloud adoption, and IT strategy to keep your business ahead.' },
  { icon: 'fas fa-chart-line', color: 'ib-orange', title: 'Business Consultancy', desc: 'Strategic planning, market entry, and operational efficiency for sustainable growth.' },
  { icon: 'fas fa-users', color: 'ib-green', title: 'Manpower Solutions', desc: 'Connecting businesses with the right talent — permanent, contractual, or project-based.' },
  { icon: 'fas fa-handshake', color: 'ib-red', title: 'Sales Solutions', desc: 'End-to-end sales strategy, CRM implementation, and team training to boost revenue.' },
]

const stats = [
  { num: '500', sup: '+', label: 'Clients Served' },
  { num: '15', sup: '+', label: 'Years Experience' },
  { num: '98', sup: '%', label: 'Satisfaction Rate' },
  { num: '50', sup: '+', label: 'Industries Covered' },
]

export default function Home() {
  useReveal()
  return (
    <div className="page">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-badge reveal">
            <span className="pulse-dot" />
            Trusted Business Partners Since 2010
          </div>
          <h1 className="reveal">
            Empowering Your<br />
            Business with <span className="hl-red">Smart</span><br />
            <span className="hl-orange">Consulting</span> Solutions
          </h1>
          <p className="hero-tagline reveal">Technology • Consultancy • Manpower • Sales Solutions</p>
          <p className="hero-desc reveal">
            Vishwleeta Consultancy Services delivers end-to-end business transformation through expert consulting,
            cutting-edge technology integration, and strategic manpower solutions tailored for your growth.
          </p>
          <div className="hero-actions reveal">
            <Link to="/services" className="btn-primary">Explore Services</Link>
            <Link to="/contact" className="btn-outline">Talk to an Expert</Link>
          </div>
          <div className="hero-stats reveal">
            {stats.map(s => (
              <div key={s.label} className="stat">
                <div className="stat-num">{s.num}<span>{s.sup}</span></div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual reveal">
          <div className="hero-card-stack">
            <div className="hc-main">
              <img src={logo} alt="Vishwleeta" className="floating-logo" />
              <h3>Vishwleeta</h3>
              <p>Consultancy Services</p>
            </div>
            <div className="hc-a1">
              <div className="hc-num red">500+</div>
              <div className="hc-lbl">Happy Clients</div>
            </div>
            <div className="hc-a2">
              <div className="hc-num green">15+</div>
              <div className="hc-lbl">Years of Trust</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="section section-alt">
        <div className="reveal" style={{textAlign:'center',marginBottom:'52px'}}>
          <span className="section-label">What We Offer</span>
          <h2 className="section-title">Our Core <span className="hl-orange">Services</span></h2>
          <div className="divider" style={{margin:'14px auto 0'}} />
        </div>
        <div className="home-services-grid">
          {services.map(s => (
            <div key={s.title} className="card home-service-card reveal">
              <div className={`icon-box ${s.color}`}><i className={s.icon} /></div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="reveal" style={{textAlign:'center',marginTop:'44px'}}>
          <Link to="/services" className="btn-primary">View All Services</Link>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section why-section">
        <div className="why-grid">
          <div className="why-left reveal">
            <span className="section-label">Why Vishwleeta</span>
            <h2 className="section-title">Your Growth Is<br />Our <span className="hl-red">Commitment</span></h2>
            <div className="divider" />
            <p className="section-sub">
              For over 15 years, we have been the trusted partner of choice for businesses seeking real, measurable transformation. Our commitment goes beyond advice — we deliver outcomes.
            </p>
            <div className="why-points">
              {[
                ['fas fa-check-circle','ib-red','Proven Track Record','500+ successful client engagements across 50+ industries.'],
                ['fas fa-users-cog','ib-orange','Expert Consultants','Multidisciplinary team with deep domain expertise and industry certifications.'],
                ['fas fa-shield-alt','ib-green','Integrity First','Transparent, ethical, and accountable in every client relationship.'],
              ].map(([icon, cls, title, desc]) => (
                <div key={title} className="why-point">
                  <div className={`icon-box ${cls}`}><i className={icon} /></div>
                  <div>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="why-right reveal">
            <div className="why-img-box">
              <img src={logo} alt="Vishwleeta" className="why-logo" />
              <div className="why-badge">
                <div className="wb-num">15+</div>
                <div className="wb-txt">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section section-alt">
        <div className="cta-strip reveal">
          <h2>Ready to <span className="hl-orange">Transform</span> Your Business?</h2>
          <p>Speak with one of our senior consultants today. No obligation, just clarity.</p>
          <div className="actions">
            <Link to="/contact" className="btn-primary">Get a Free Consultation</Link>
            <Link to="/about" className="btn-outline">Learn About Us</Link>
          </div>
        </div>
      </section>

    </div>
  )
}
