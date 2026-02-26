import { useState } from 'react'
import useReveal from '../hooks/useReveal'
import './Contact.css'

export default function Contact() {
  useReveal()
  const [form, setForm] = useState({ fname:'', lname:'', email:'', phone:'', company:'', service:'', message:'' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.fname.trim()) e.fname = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.service) e.service = 'Please select a service'
    if (!form.message.trim()) e.message = 'Required'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setSubmitted(true)
  }

  const info = [
    { icon:'fas fa-map-marker-alt', cls:'ib-red', label:'Head Office', lines:['Vishwleeta Consultancy Services Pvt. Ltd.', 'Mumbai, Maharashtra 400001, India'] },
    { icon:'fas fa-phone-alt', cls:'ib-orange', label:'Phone', lines:['+91 12345 67890', '+91 12345 67891'] },
    { icon:'fas fa-envelope', cls:'ib-green', label:'Email', lines:['info@vishwleeta.com', 'business@vishwleeta.com'] },
    { icon:'fas fa-clock', cls:'ib-red', label:'Business Hours', lines:['Mon – Fri: 9:00 AM – 6:00 PM', 'Saturday: 10:00 AM – 2:00 PM'] },
  ]

  return (
    <div className="page">
      <div className="page-banner">
        <div className="page-banner-inner">
          <span className="page-banner-label">Reach Out</span>
          <h1>Let's <span className="hl-orange">Work Together</span></h1>
          <p>Ready to transform your business? Our consultants are here to help. Reach out and we'll get back to you within 24 hours.</p>
          <div className="divider" />
        </div>
      </div>

      <section className="section">
        <div className="contact-grid">

          {/* ── LEFT ── */}
          <div className="contact-left">
            <div className="reveal">
              <span className="section-label">Contact Information</span>
              <h2 className="section-title" style={{marginBottom:'8px'}}>Get In <span className="hl-red">Touch</span></h2>
              <div className="divider" style={{marginBottom:'32px'}} />
            </div>
            <div className="contact-info">
              {info.map(i => (
                <div key={i.label} className="contact-item reveal">
                  <div className={`icon-box ${i.cls}`}><span><i className={i.icon} /></span></div>
                  <div>
                    <h4>{i.label}</h4>
                    {i.lines.map(l => <p key={l}>{l}</p>)}
                  </div>
                </div>
              ))}
            </div>
            <div className="reveal" style={{marginTop:'32px'}}>
              <p className="social-title">Connect On Social</p>
              <div className="social-row">
                {[
                  ['fab fa-linkedin-in','LinkedIn'],
                  ['fab fa-twitter','Twitter'],
                  ['fab fa-facebook-f','Facebook'],
                  ['fab fa-instagram','Instagram'],
                  ['fab fa-whatsapp','WhatsApp'],
                ].map(([icon,label]) => (
                  <a key={label} href="#" className="soc-btn" title={label}>
                    <i className={icon} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── FORM ── */}
          <div className="contact-form-wrap reveal">
            {!submitted ? (
              <div className="contact-form card">
                <h3>Send Us a Message</h3>
                <p className="form-intro">Fill in the form and one of our consultants will reach out within 24 hours.</p>

                <div className="form-row">
                  <div className={`fg ${errors.fname?'fg-err':''}`}>
                    <label>First Name *</label>
                    <input type="text" placeholder="Rajesh" value={form.fname} onChange={e=>setForm({...form,fname:e.target.value})}/>
                    {errors.fname && <span className="ferr">{errors.fname}</span>}
                  </div>
                  <div className="fg">
                    <label>Last Name</label>
                    <input type="text" placeholder="Kumar" value={form.lname} onChange={e=>setForm({...form,lname:e.target.value})}/>
                  </div>
                </div>
                <div className="form-row">
                  <div className={`fg ${errors.email?'fg-err':''}`}>
                    <label>Email Address *</label>
                    <input type="email" placeholder="you@company.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
                    {errors.email && <span className="ferr">{errors.email}</span>}
                  </div>
                  <div className="fg">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
                  </div>
                </div>
                <div className="fg">
                  <label>Company Name</label>
                  <input type="text" placeholder="Your Company Pvt. Ltd." value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/>
                </div>
                <div className={`fg ${errors.service?'fg-err':''}`}>
                  <label>Service Interested In *</label>
                  <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>
                    <option value="">Select a service...</option>
                    <option>Technology Consulting</option>
                    <option>Business Consultancy</option>
                    <option>Manpower Solutions</option>
                    <option>Sales Solutions</option>
                    <option>Process Optimization</option>
                    <option>Market Expansion</option>
                    <option>Other / Not Sure</option>
                  </select>
                  {errors.service && <span className="ferr">{errors.service}</span>}
                </div>
                <div className={`fg ${errors.message?'fg-err':''}`}>
                  <label>Your Message *</label>
                  <textarea placeholder="Tell us about your business challenge or requirement..." value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/>
                  {errors.message && <span className="ferr">{errors.message}</span>}
                </div>
                <button className="submit-btn" onClick={handleSubmit}>
                  <i className="fas fa-paper-plane" /> Send Message
                </button>
              </div>
            ) : (
              <div className="form-success card">
                <div className="success-icon"><i className="fas fa-check" /></div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out to Vishwleeta Consultancy Services. One of our senior consultants will get back to you within 24 business hours.</p>
                <button className="submit-btn" style={{width:'auto',padding:'12px 28px'}} onClick={()=>setSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section section-alt">
        <div className="reveal" style={{textAlign:'center',marginBottom:'48px'}}>
          <span className="section-label">Common Questions</span>
          <h2 className="section-title">Quick <span className="hl-green">Answers</span></h2>
          <div className="divider" style={{margin:'14px auto 0'}} />
        </div>
        <div className="faq-grid">
          {[
            ['How quickly can you start on an engagement?', 'We can typically begin a new engagement within 1–2 weeks of signing, depending on project scope and team availability.'],
            ['Do you work with small businesses?', 'Absolutely. We work with businesses of all sizes — from startups and SMEs to large enterprises and multinationals.'],
            ['What industries do you specialize in?', 'We serve 50+ industries including IT, Finance, Retail, Healthcare, Logistics, Agro, Manufacturing, and more.'],
            ['Is the initial consultation free?', 'Yes! Our first discovery call (30 minutes) is completely free with no obligations. We use it to understand your needs.'],
            ['Do you offer ongoing support after a project?', 'Yes. Many of our clients engage us on a retainer basis for ongoing advisory, support, and continuous improvement.'],
            ['How do you measure the success of an engagement?', 'We define clear KPIs and success metrics at the start of every engagement and report against them regularly.'],
          ].map(([q,a]) => (
            <div key={q} className="card faq-card reveal">
              <div className="faq-q"><i className="fas fa-question-circle" />{q}</div>
              <p className="faq-a">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
