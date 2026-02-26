import { useState } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'
import './Services.css'

const services = [
  {
    id: 'tech',
    icon: 'fas fa-laptop-code', cls: 'ib-red',
    title: 'Technology Consulting',
    tagline: 'Digital Transformation at Scale',
    desc: 'In today\'s fast-paced digital economy, technology is the greatest enabler of growth. Our Technology Consulting practice helps organizations harness the right technologies to drive efficiency, agility, and innovation.',
    features: ['Digital Transformation Strategy', 'Cloud Migration & Architecture', 'IT Infrastructure Modernization', 'Software Selection & Implementation', 'Cybersecurity Advisory', 'Data Analytics & Business Intelligence'],
    tags: ['Digital Transformation', 'Cloud', 'IT Strategy', 'Cybersecurity'],
    accent: 'red',
  },
  {
    id: 'biz',
    icon: 'fas fa-chart-line', cls: 'ib-orange',
    title: 'Business Consultancy',
    tagline: 'Strategy That Drives Results',
    desc: 'Our Business Consultancy practice delivers end-to-end advisory services — from market entry and competitive positioning to operational redesign and change management — all rooted in data and industry expertise.',
    features: ['Strategic Business Planning', 'Market Entry & Competitive Analysis', 'Business Process Re-engineering', 'Change Management', 'Financial Planning & Modelling', 'Corporate Governance Advisory'],
    tags: ['Strategic Planning', 'Market Entry', 'Operations', 'Governance'],
    accent: 'orange',
  },
  {
    id: 'manpower',
    icon: 'fas fa-users', cls: 'ib-green',
    title: 'Manpower Solutions',
    tagline: 'The Right People, Every Time',
    desc: 'People are your most valuable asset. Our Manpower Solutions division specializes in connecting businesses with top talent — whether permanent, contractual, or project-based — ensuring cultural fit and technical excellence.',
    features: ['Executive & Leadership Search', 'Bulk Recruitment & Campus Hiring', 'Contract & Temporary Staffing', 'HR Process Outsourcing', 'Payroll & Compliance Management', 'Employee Onboarding & Training'],
    tags: ['Executive Search', 'Staffing', 'HR Outsourcing', 'Payroll'],
    accent: 'green',
  },
  {
    id: 'sales',
    icon: 'fas fa-handshake', cls: 'ib-red',
    title: 'Sales Solutions',
    tagline: 'Accelerate Your Revenue Engine',
    desc: 'Revenue growth requires more than a good product — it demands a disciplined, data-driven sales system. We design, build, and optimize your entire sales engine, from strategy to execution to performance management.',
    features: ['Sales Strategy & Go-to-Market', 'CRM Selection & Implementation', 'Sales Team Training & Coaching', 'Performance Metrics & KPIs', 'Channel Partner Development', 'Lead Generation & Demand Generation'],
    tags: ['Sales Strategy', 'CRM', 'Team Training', 'Lead Gen'],
    accent: 'red',
  },
  {
    id: 'process',
    icon: 'fas fa-sitemap', cls: 'ib-orange',
    title: 'Process Optimization',
    tagline: 'Do More With Less',
    desc: 'Hidden inefficiencies cost businesses millions every year. Our Process Optimization team audits, redesigns, and automates your critical workflows — helping you reduce costs, eliminate waste, and improve throughput.',
    features: ['Business Process Audit & Mapping', 'Lean & Six Sigma Implementation', 'Workflow Automation (RPA)', 'SOP Development & Documentation', 'Cost Reduction Analysis', 'Quality Management Systems'],
    tags: ['Lean', 'Automation', 'Cost Reduction', 'Quality'],
    accent: 'orange',
  },
  {
    id: 'market',
    icon: 'fas fa-globe-asia', cls: 'ib-green',
    title: 'Market Expansion',
    tagline: 'Grow Beyond Boundaries',
    desc: 'Ready to enter new geographies or scale across borders? Our Market Expansion practice provides deep market intelligence, regulatory navigation, local partnerships, and go-to-market execution for sustainable global growth.',
    features: ['Market Research & Feasibility Studies', 'Regulatory & Compliance Guidance', 'Go-to-Market Strategy', 'Local Partner & Distributor Networks', 'Brand Localization', 'International Business Setup'],
    tags: ['Market Research', 'GTM Strategy', 'Regulatory', 'International'],
    accent: 'green',
  },
]

const accentColors = { red: 'var(--red)', orange: 'var(--orange)', green: 'var(--green)' }

export default function Services() {
  useReveal()
  const [active, setActive] = useState(null)

  return (
    <div className="page">
      <div className="page-banner">
        <div className="page-banner-inner">
          <span className="page-banner-label">What We Offer</span>
          <h1>Our <span className="hl-orange">Services</span></h1>
          <p>Comprehensive consulting solutions across Technology, Business, Manpower, and Sales — designed to create real, measurable impact for your organization.</p>
          <div className="divider" />
        </div>
      </div>

      {/* ── SERVICE CARDS ── */}
      <section className="section">
        <div className="services-grid">
          {services.map(s => (
            <div
              key={s.id}
              className={`svc-card card reveal${active === s.id ? ' svc-open' : ''}`}
              style={active === s.id ? { borderColor: accentColors[s.accent] } : {}}
            >
              <div className="svc-card-header" onClick={() => setActive(active === s.id ? null : s.id)}>
                <div className={`icon-box ${s.cls}`}><i className={s.icon} /></div>
                <div className="svc-card-title-block">
                  <h3>{s.title}</h3>
                  <p className="svc-tagline">{s.tagline}</p>
                </div>
                <button className="svc-toggle" style={active === s.id ? { color: accentColors[s.accent] } : {}}>
                  <i className={`fas ${active === s.id ? 'fa-chevron-up' : 'fa-chevron-down'}`} />
                </button>
              </div>
              <p className="svc-desc">{s.desc}</p>
              {active === s.id && (
                <div className="svc-features">
                  <h4>Key Offerings</h4>
                  <ul>
                    {s.features.map(f => (
                      <li key={f}>
                        <i className="fas fa-check" style={{ color: accentColors[s.accent] }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="svc-tags">
                {s.tags.map(t => <span key={t} className="svc-tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section section-alt">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '52px' }}>
          <span className="section-label">How We Work</span>
          <h2 className="section-title">Our <span className="hl-red">Engagement</span> Process</h2>
          <div className="divider" style={{ margin: '14px auto 0' }} />
        </div>
        <div className="process-grid">
          {[
            { n: '01', icon: 'fas fa-comments', cls: 'ib-red', title: 'Discovery Call', desc: 'We begin with a deep-dive conversation to understand your business, challenges, goals, and current situation.' },
            { n: '02', icon: 'fas fa-search', cls: 'ib-orange', title: 'Assessment', desc: 'Our team conducts a thorough analysis of your operations, market position, and opportunities.' },
            { n: '03', icon: 'fas fa-map', cls: 'ib-green', title: 'Strategy Design', desc: 'We craft a bespoke, actionable roadmap with clear milestones, deliverables, and success metrics.' },
            { n: '04', icon: 'fas fa-rocket', cls: 'ib-red', title: 'Execution', desc: 'Our consultants work alongside your team to implement the plan with precision and agility.' },
            { n: '05', icon: 'fas fa-chart-bar', cls: 'ib-orange', title: 'Measurement', desc: 'We track KPIs, measure outcomes, and continuously refine the approach for maximum impact.' },
            { n: '06', icon: 'fas fa-sync-alt', cls: 'ib-green', title: 'Ongoing Support', desc: 'Long-term partnerships mean we stay by your side — available for advice, reviews, and next steps.' },
          ].map(p => (
            <div key={p.n} className="card process-card reveal">
              <div className="process-num">{p.n}</div>
              <div className={`icon-box ${p.cls}`} style={{ marginBottom: '14px' }}><i className={p.icon} /></div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section">
        <div className="cta-strip reveal">
          <h2>Not Sure Which Service <span className="hl-orange">You Need?</span></h2>
          <p>Our consultants will help you identify the right solutions in a free 30-minute discovery call.</p>
          <div className="actions">
            <Link to="/contact" className="btn-primary">Book a Free Call</Link>
            <Link to="/about" className="btn-outline">Learn About Us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
