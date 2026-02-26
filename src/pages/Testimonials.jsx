import { useState } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'
import './Testimonials.css'

const testimonials = [
  { init:'RK', name:'Rajesh Kumar', role:'CEO, TechNova Solutions', color:'ta-red', rating:5, service:'Technology Consulting', text:'Vishwleeta\'s technology consulting team transformed our entire IT infrastructure within 6 months. The efficiency gains were beyond what we expected. Their approach was methodical, collaborative, and truly world-class. I would recommend them without hesitation.' },
  { init:'PM', name:'Priya Mehta', role:'HR Director, GlobalEdge Corp', color:'ta-orange', rating:5, service:'Manpower Solutions', text:'Their manpower solutions helped us scale our team from 50 to 200 employees in under a year without compromising on quality. Every candidate was perfectly aligned with our company culture and technical requirements. Outstanding partner.' },
  { init:'AS', name:'Anil Sharma', role:'Managing Director, Pinnacle Retail', color:'ta-green', rating:5, service:'Sales Solutions', text:'The sales strategy framework Vishwleeta built for us increased our quarterly revenue by 40%. Their understanding of the market is exceptional and their execution is flawless. We now have a sales engine that works even when we sleep.' },
  { init:'SK', name:'Sunita Kapoor', role:'COO, BrightPath Industries', color:'ta-red', rating:5, service:'Business Consultancy', text:'From business strategy to process optimization, Vishwleeta has been an invaluable partner. They do not just consult — they become part of your team and deliver real outcomes. Our operational efficiency improved by 35% in one year.' },
  { init:'VN', name:'Vikram Nair', role:'Founder, Nexgen Ventures', color:'ta-orange', rating:5, service:'Market Expansion', text:'We engaged Vishwleeta for our market expansion into Southeast Asia. Their research, regulatory insights, and on-ground network helped us launch 8 months ahead of our original timeline. The ROI on this engagement was extraordinary.' },
  { init:'DG', name:'Deepak Gupta', role:'President, Meridian Group', color:'ta-green', rating:5, service:'Business Consultancy', text:'A highly professional team with deep expertise across domains. Vishwleeta\'s consultants are thought leaders who challenge you to think bigger and act smarter. Three years into our partnership and we keep finding new ways to grow together.' },
  { init:'MR', name:'Manish Rao', role:'CFO, CapFirst Finance', color:'ta-red', rating:5, service:'Process Optimization', text:'Vishwleeta\'s process optimization work saved us ₹2.4 crore annually by identifying and eliminating redundant workflows. The team was professional, thorough, and incredibly easy to work with throughout the entire engagement.' },
  { init:'LA', name:'Lakshmi Anand', role:'Director, GreenHarvest Agro', color:'ta-orange', rating:5, service:'Technology Consulting', text:'We were skeptical about adopting new technology given our traditional business model, but Vishwleeta guided us through the digital transition with patience and expertise. Our productivity has doubled and our team loves the new systems.' },
  { init:'KP', name:'Kiran Patel', role:'VP Operations, SwiftLogix', color:'ta-green', rating:5, service:'Manpower Solutions', text:'The quality of candidates provided by Vishwleeta is consistently excellent. They take the time to truly understand our requirements and never send us profiles that do not fit. They have become our exclusive talent partner for all roles.' },
]

const colors = { 'ta-red': 'linear-gradient(135deg,#D72B2B,#901b1b)', 'ta-orange': 'linear-gradient(135deg,#F5A200,#a07000)', 'ta-green': 'linear-gradient(135deg,#1A6B3C,#0d3d22)' }

export default function Testimonials() {
  useReveal()
  const [filter, setFilter] = useState('All')
  const services = ['All', 'Technology Consulting', 'Business Consultancy', 'Manpower Solutions', 'Sales Solutions', 'Process Optimization', 'Market Expansion']
  const filtered = filter === 'All' ? testimonials : testimonials.filter(t => t.service === filter)

  return (
    <div className="page">
      <div className="page-banner">
        <div className="page-banner-inner">
          <span className="page-banner-label">Client Voices</span>
          <h1>What Our <span className="hl-red">Clients</span> Say</h1>
          <p>Real testimonials from real business leaders who have experienced the Vishwleeta difference firsthand.</p>
          <div className="divider" />
        </div>
      </div>

      {/* ── FILTER ── */}
      <section className="section">
        <div className="test-filters reveal">
          {services.map(s => (
            <button
              key={s}
              className={`filter-btn${filter === s ? ' active' : ''}`}
              onClick={() => setFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="test-grid">
          {filtered.map((t, i) => (
            <div key={i} className="test-card card reveal">
              <div className="test-quote">"</div>
              <p className="test-text">{t.text}</p>
              <div className="test-stars">
                {'★'.repeat(t.rating)}
              </div>
              <div className="test-service-tag">{t.service}</div>
              <div className="test-author">
                <div className="test-avatar" style={{ background: colors[t.color] }}>{t.init}</div>
                <div>
                  <h5>{t.name}</h5>
                  <p>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── RATING SUMMARY ── */}
      <section className="section section-alt">
        <div className="rating-grid">
          {[
            { label: 'Overall Satisfaction', score: '4.9', sub: 'Based on 500+ reviews' },
            { label: 'Would Recommend', score: '98%', sub: 'Client recommendation rate' },
            { label: 'Return Clients', score: '85%', sub: 'Clients who engage again' },
            { label: 'On-Time Delivery', score: '96%', sub: 'Projects delivered on schedule' },
          ].map(r => (
            <div key={r.label} className="card rating-card reveal">
              <div className="rating-score">{r.score}</div>
              <div className="rating-stars">★★★★★</div>
              <h4>{r.label}</h4>
              <p>{r.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section">
        <div className="cta-strip reveal">
          <h2>Become Our Next <span className="hl-orange">Success Story</span></h2>
          <p>Join 500+ businesses that have transformed with Vishwleeta Consultancy Services.</p>
          <div className="actions">
            <Link to="/contact" className="btn-primary">Start Your Journey</Link>
            <Link to="/services" className="btn-outline">View Our Services</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
