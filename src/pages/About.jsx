import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'
import logo from '../assets/logo.jpg'
import './About.css'

const values = [
  { icon: 'fas fa-bullseye', cls: 'ib-red', title: 'Integrity', desc: 'We operate with unwavering honesty and transparency in every client relationship and business decision.' },
  { icon: 'fas fa-star', cls: 'ib-orange', title: 'Excellence', desc: 'We set high standards and constantly push the boundaries of what is possible for our clients.' },
  { icon: 'fas fa-heart', cls: 'ib-green', title: 'Client-Centricity', desc: 'Every strategy, solution, and recommendation is built entirely around your goals and challenges.' },
  { icon: 'fas fa-lightbulb', cls: 'ib-red', title: 'Innovation', desc: 'We embrace new ideas, technologies, and methods to deliver cutting-edge solutions.' },
  { icon: 'fas fa-shield-alt', cls: 'ib-orange', title: 'Accountability', desc: 'We take ownership of results and stand behind every commitment we make to our clients.' },
  { icon: 'fas fa-handshake', cls: 'ib-green', title: 'Partnership', desc: 'We think of ourselves as an extension of your team, not just an external vendor.' },
]

const team = [
  { initial: 'KJ', name: 'Karan Jaiswal', role: 'Founder & CEO', color: 'ta-red', exp: '20+ yrs', domain: 'Strategy & Consulting' },
  { initial: 'PS', name: 'Priya Sharma', role: 'Director – Technology', color: 'ta-orange', exp: '15+ yrs', domain: 'IT & Digital' },
  { initial: 'RS', name: 'Rakesh Singh', role: 'Head – Manpower', color: 'ta-green', exp: '12+ yrs', domain: 'HR & Talent' },
  { initial: 'NM', name: 'Neha Mehta', role: 'Head – Sales', color: 'ta-red', exp: '10+ yrs', domain: 'Sales & CRM' },
]

// ── EDIT DIRECTORS HERE ──────────────────────────────────────────
// Replace the placeholder content below with your real director details.
// - initial : 2-letter abbreviation shown as avatar (e.g. 'RK')
// - name    : Full name
// - role    : Designation (e.g. 'Managing Director')
// - color   : Avatar color — choose from: 'ta-red' | 'ta-orange' | 'ta-green'
// - bio     : 2-3 sentence professional background
// - exp     : Years of experience tag (e.g. '25+ yrs')
// - domain  : Area of expertise tag (e.g. 'Strategy & Growth')
// ─────────────────────────────────────────────────────────────────
const directors = [
  {
    initial: 'RK',
    name: 'Rajesh Kumar',                          // ← Replace with real name
    role: 'Managing Director',                      // ← Replace with real role
    color: 'ta-red',
    bio: 'A seasoned business leader with over 25 years of experience in consulting and corporate strategy. Rajesh has led large-scale transformation projects across Fortune 500 companies and emerging enterprises, bringing a rare combination of strategic vision and operational discipline to Vishwleeta.',
    exp: '25+ yrs',
    domain: 'Strategy & Growth',
  },
  {
    initial: 'SP',
    name: 'Sunita Patel',                          // ← Replace with real name
    role: 'Director – Operations',                  // ← Replace with real role
    color: 'ta-orange',
    bio: 'Sunita brings 20 years of expertise in operations management, process optimization, and client delivery excellence. Her leadership has been instrumental in scaling Vishwleeta\'s delivery capabilities and maintaining the highest standards of client satisfaction across all service lines.',
    exp: '20+ yrs',
    domain: 'Operations & Delivery',
  },
  {
    initial: 'AM',
    name: 'Anil Mehta',                            // ← Replace with real name
    role: 'Director – Business Development',        // ← Replace with real role
    color: 'ta-green',
    bio: 'With 18 years in business development and client relations, Anil has been the driving force behind Vishwleeta\'s growth from a boutique firm to a pan-India consulting powerhouse. His deep industry network and client-first philosophy have built lasting partnerships across sectors.',
    exp: '18+ yrs',
    domain: 'Business Development',
  },
]
// ─────────────────────────────────────────────────────────────────

const milestones = [
  { year: '2010', event: 'Vishwleeta Consultancy Services founded in Mumbai with a team of 5.' },
  { year: '2013', event: 'Expanded services to include IT consulting; crossed 100 clients.' },
  { year: '2016', event: 'Launched Manpower division; pan-India operations established.' },
  { year: '2019', event: 'Entered Sales Solutions vertical; 300+ clients served.' },
  { year: '2022', event: 'International expansion; partnerships across Southeast Asia.' },
  { year: '2025', event: '500+ clients, 50+ industries, 15 years of trusted excellence.' },
]

export default function About() {
  useReveal()
  return (
    <div className="page">

      {/* ── BANNER ── */}
      <div className="page-banner">
        <div className="page-banner-inner">
          <span className="page-banner-label">Who We Are</span>
          <h1>About <span className="hl-red">Vishwleeta</span></h1>
          <p>Fifteen years of delivering meaningful business transformation through expertise, integrity, and a relentless focus on client outcomes.</p>
          <div className="divider" />
        </div>
      </div>

      {/* ── STORY ── */}
      <section className="section">
        <div className="about-story-grid">
          <div className="reveal">
            <span className="section-label">Our Story</span>
            <h2 className="section-title">Built on Trust,<br />Driven by <span className="hl-red">Purpose</span></h2>
            <div className="divider" />
            <p className="section-sub">
              Founded in 2010 in Mumbai, Vishwleeta Consultancy Services Pvt. Ltd. began with a simple but powerful belief: businesses deserve partners who genuinely care about their success.
            </p>
            <p className="section-sub" style={{marginTop:'14px'}}>
              Starting as a boutique consulting firm, we quickly earned a reputation for delivering practical, high-impact solutions across Technology, Business Strategy, Manpower, and Sales — growing to serve 500+ clients across more than 50 industries in India and beyond.
            </p>
            <p className="section-sub" style={{marginTop:'14px'}}>
              Today, our multidisciplinary team of experts brings deep domain knowledge, a results-first mindset, and a commitment to long-term partnerships that create lasting value.
            </p>
            <div style={{display:'flex',gap:'16px',marginTop:'30px',flexWrap:'wrap'}}>
              <Link to="/services" className="btn-primary">Our Services</Link>
              <Link to="/contact" className="btn-outline">Work With Us</Link>
            </div>
          </div>
          <div className="reveal">
            <div className="about-img-box">
              <img src={logo} alt="Vishwleeta" className="about-logo" />
              <div className="about-badge-tl"><div className="abt-n">15+</div><div className="abt-t">Years</div></div>
              <div className="about-badge-br"><div className="abt-n">500+</div><div className="abt-t">Clients</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MISSION / VISION ── */}
      <section className="section section-alt">
        <div className="mv-grid">
          {[
            { icon:'fas fa-bullseye', cls:'ib-red', label:'Our Mission', title:'Empower Through Expertise', desc:'To empower organizations of every size with strategic insights, innovative solutions, and execution excellence that create sustainable competitive advantage and long-term growth.' },
            { icon:'fas fa-eye', cls:'ib-orange', label:'Our Vision', title:'Be the Most Trusted Partner', desc:'To be the most trusted consulting partner in South Asia — recognized for our integrity, impact, and the genuine transformation we create for every client we serve.' },
            { icon:'fas fa-compass', cls:'ib-green', label:'Our Approach', title:'Outcome-Driven Consulting', desc:'We do not believe in generic frameworks. Every engagement begins with deep listening, followed by tailored strategy and rigorous execution — measuring success purely by your results.' },
          ].map(m => (
            <div key={m.label} className="card mv-card reveal">
              <div className={`icon-box ${m.cls}`} style={{marginBottom:'18px'}}><i className={m.icon} /></div>
              <span className="section-label" style={{marginBottom:'8px'}}>{m.label}</span>
              <h3 className="mv-title">{m.title}</h3>
              <p className="mv-desc">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="section">
        <div className="reveal" style={{textAlign:'center',marginBottom:'52px'}}>
          <span className="section-label">What We Stand For</span>
          <h2 className="section-title">Our Core <span className="hl-orange">Values</span></h2>
          <div className="divider" style={{margin:'14px auto 0'}} />
        </div>
        <div className="values-grid">
          {values.map(v => (
            <div key={v.title} className="card value-card reveal">
              <div className={`icon-box ${v.cls}`}><i className={v.icon} /></div>
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="section section-alt">
        <div className="reveal" style={{textAlign:'center',marginBottom:'52px'}}>
          <span className="section-label">Our Journey</span>
          <h2 className="section-title">15 Years of <span className="hl-green">Milestones</span></h2>
          <div className="divider" style={{margin:'14px auto 0'}} />
        </div>
        <div className="timeline">
          {milestones.map((m, i) => (
            <div key={m.year} className={`tl-item ${i%2===0?'tl-left':'tl-right'} reveal`}>
              <div className="tl-card card">
                <div className="tl-year">{m.year}</div>
                <p>{m.event}</p>
              </div>
              <div className="tl-dot" />
            </div>
          ))}
          <div className="tl-line" />
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="section">
        <div className="reveal" style={{textAlign:'center',marginBottom:'52px'}}>
          <span className="section-label">Leadership</span>
          <h2 className="section-title">Meet Our <span className="hl-red">Team</span></h2>
          <div className="divider" style={{margin:'14px auto 0'}} />
        </div>
        <div className="team-grid">
          {team.map(t => (
            <div key={t.name} className="card team-card reveal">
              <div className={`team-avatar ${t.color}`}>{t.initial}</div>
              <h3>{t.name}</h3>
              <p className="team-role">{t.role}</p>
              <div className="team-tags">
                <span>{t.exp}</span>
                <span>{t.domain}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DIRECTORS ── */}
      <section className="section section-alt">
        <div className="reveal" style={{textAlign:'center',marginBottom:'52px'}}>
          <span className="section-label">Board of Directors</span>
          <h2 className="section-title">Our <span className="hl-orange">Directors</span></h2>
          <div className="divider" style={{margin:'14px auto 0'}} />
          <p style={{color:'var(--muted)',fontSize:'0.95rem',marginTop:'14px',maxWidth:'520px',margin:'14px auto 0'}}>
            Guided by visionary leadership with decades of combined experience across industries.
          </p>
        </div>
        <div className="directors-grid">
          {directors.map(d => (
            <div key={d.name} className="card director-card reveal">
              {/* Avatar */}
              <div className="director-top">
                <div className={`director-avatar ${d.color}`}>{d.initial}</div>
                <div className="director-meta">
                  <h3>{d.name}</h3>
                  <p className="director-role">{d.role}</p>
                  <div className="director-tags">
                    <span><i className="fas fa-briefcase" />{d.exp}</span>
                    <span><i className="fas fa-layer-group" />{d.domain}</span>
                  </div>
                </div>
              </div>
              {/* Divider line */}
              <div className="director-divider" />
              {/* Bio */}
              <p className="director-bio">{d.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section section-alt">
        <div className="cta-strip reveal">
          <h2>Ready to <span className="hl-orange">Partner</span> With Us?</h2>
          <p>Let's discuss how Vishwleeta can help your business reach its next milestone.</p>
          <div className="actions">
            <Link to="/contact" className="btn-primary">Get in Touch</Link>
            <Link to="/services" className="btn-outline">See Our Services</Link>
          </div>
        </div>
      </section>

    </div>
  )
}
