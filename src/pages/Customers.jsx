import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'
import './Customers.css'

const sectors = [
  {
    name: 'Information Technology',
    cls: 'ib-red',
    icon: 'fas fa-microchip',
    clients: ['TechNova Solutions', 'SoftCraft Technologies', 'DataPlex Systems', 'CloudNine IT', 'InnoCode Labs'],
  },
  {
    name: 'Finance & Banking',
    cls: 'ib-orange',
    icon: 'fas fa-landmark',
    clients: ['CapFirst Finance', 'Meridian Group', 'GoldLeaf Investments', 'SecureBank Corp', 'PrimeCapital Ltd'],
  },
  {
    name: 'Retail & FMCG',
    cls: 'ib-green',
    icon: 'fas fa-shopping-bag',
    clients: ['Pinnacle Retail', 'BrightPath Industries', 'SwiftMart India', 'FreshLife Brands', 'TrendWave Fashion'],
  },
  {
    name: 'Healthcare & Pharma',
    cls: 'ib-red',
    icon: 'fas fa-heartbeat',
    clients: ['HealthFirst Clinics', 'MediCare Solutions', 'PharmaPlus India', 'VitalCare Labs', 'CurePath Hospitals'],
  },
  {
    name: 'Logistics & Supply Chain',
    cls: 'ib-orange',
    icon: 'fas fa-truck',
    clients: ['SwiftLogix Ltd', 'CargoFirst India', 'FleetPro Logistics', 'TrackWise Supply', 'MoveIt Express'],
  },
  {
    name: 'Agriculture & Agro',
    cls: 'ib-green',
    icon: 'fas fa-seedling',
    clients: ['GreenHarvest Agro', 'FarmFirst Solutions', 'CropMax India', 'AgriLink Global', 'NatureFresh Co.'],
  },
]

const logos = [
  { init:'TN', name:'TechNova', cls:'lc-red' },
  { init:'GE', name:'GlobalEdge', cls:'lc-orange' },
  { init:'PR', name:'Pinnacle Retail', cls:'lc-green' },
  { init:'BP', name:'BrightPath', cls:'lc-red' },
  { init:'NV', name:'Nexgen', cls:'lc-orange' },
  { init:'MG', name:'Meridian', cls:'lc-green' },
  { init:'SL', name:'SwiftLogix', cls:'lc-red' },
  { init:'CF', name:'CapFirst', cls:'lc-orange' },
  { init:'GH', name:'GreenHarvest', cls:'lc-green' },
  { init:'SB', name:'SkyBridge', cls:'lc-red' },
  { init:'DX', name:'DataPlex', cls:'lc-orange' },
  { init:'CN', name:'CloudNine', cls:'lc-green' },
  { init:'HF', name:'HealthFirst', cls:'lc-red' },
  { init:'FM', name:'FarmFirst', cls:'lc-orange' },
  { init:'CC', name:'CargoFirst', cls:'lc-green' },
]

export default function Customers() {
  useReveal()
  return (
    <div className="page">
      <div className="page-banner">
        <div className="page-banner-inner">
          <span className="page-banner-label">Our Esteemed Clients</span>
          <h1>Businesses That <span className="hl-green">Trust Us</span></h1>
          <p>We are proud to have partnered with 500+ organizations across 50+ industries, delivering measurable transformation at every scale.</p>
          <div className="divider" />
        </div>
      </div>

      {/* ── LOGO WALL ── */}
      <section className="section">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '44px' }}>
          <span className="section-label">Our Client Portfolio</span>
          <h2 className="section-title">Trusted by <span className="hl-orange">Leaders</span> Across Industries</h2>
          <div className="divider" style={{ margin: '14px auto 0' }} />
        </div>
        <div className="logo-grid">
          {logos.map(l => (
            <div key={l.name} className={`logo-card card ${l.cls} reveal`}>
              <div className="logo-init">{l.init}</div>
              <span>{l.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── BY SECTOR ── */}
      <section className="section section-alt">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '52px' }}>
          <span className="section-label">Industries We Serve</span>
          <h2 className="section-title">50+ Industries, <span className="hl-red">One Partner</span></h2>
          <div className="divider" style={{ margin: '14px auto 0' }} />
        </div>
        <div className="sector-grid">
          {sectors.map(s => (
            <div key={s.name} className="card sector-card reveal">
              <div className="sector-header">
                <div className={`icon-box ${s.cls}`}><i className={s.icon} /></div>
                <h3>{s.name}</h3>
              </div>
              <ul className="client-list">
                {s.clients.map(c => (
                  <li key={c}><i className="fas fa-check-circle" />{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="section">
        <div className="trust-grid">
          {[
            { num: '500', sup: '+', label: 'Total Clients', sub: 'Across India & beyond', cls: 'tn-red' },
            { num: '50', sup: '+', label: 'Industries', sub: 'From tech to agro', cls: 'tn-orange' },
            { num: '15', sup: '+', label: 'Years of Trust', sub: 'Since 2010', cls: 'tn-green' },
            { num: '98', sup: '%', label: 'Retention Rate', sub: 'Clients who stay with us', cls: 'tn-red' },
            { num: '85', sup: '%', label: 'Return Clients', sub: 'Repeat engagements', cls: 'tn-orange' },
            { num: '40', sup: '+', label: 'Expert Consultants', sub: 'Specialists on your side', cls: 'tn-green' },
          ].map(s => (
            <div key={s.label} className="card trust-card reveal">
              <div className={`trust-num ${s.cls}`}>{s.num}<span>{s.sup}</span></div>
              <h4>{s.label}</h4>
              <p>{s.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section section-alt">
        <div className="cta-strip reveal">
          <h2>Join Our <span className="hl-orange">Growing Family</span> of Clients</h2>
          <p>Be part of a community of 500+ businesses transformed by Vishwleeta Consultancy Services.</p>
          <div className="actions">
            <Link to="/contact" className="btn-primary">Get Started Today</Link>
            <Link to="/testimonials" className="btn-outline">Read Testimonials</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
