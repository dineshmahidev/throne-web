import { useState } from 'react'
import './App.css'

const services = [
  {
    num: '01',
    icon: '/icons/mobile.svg',
    title: 'Mobile Apps',
    sub: 'iOS & Android',
    desc: 'Fast, intuitive cross-platform and native mobile apps built for seamless customer and field-team experiences.',
    tags: ['Android & iOS', 'Push & Sync'],
    featured: true,
  },
  {
    num: '02',
    icon: '/icons/desktop.svg',
    title: 'Desktop App',
    sub: 'With Local Support',
    desc: 'Reliable offline-ready desktop software for billing counters, labs, and mills backed by dedicated local support.',
    tags: ['Offline Ready', 'Local Support'],
    featured: true,
  },
  {
    num: '03',
    icon: '/icons/web.svg',
    title: 'Website',
    sub: 'Development',
    desc: 'High-converting agency websites, portals, and matrimony platforms engineered for speed and clarity.',
    tags: ['Responsive UI', 'SEO Ready'],
  },
  {
    num: '04',
    icon: '/icons/crm.svg',
    title: 'CRM',
    sub: 'Solutions',
    desc: 'Track leads, automate follow-ups, and manage client relationships from one clean dashboard.',
    tags: ['Lead Pipeline', 'Client Portal'],
  },
  {
    num: '05',
    icon: '/icons/erp.svg',
    title: 'ERP',
    sub: 'Solutions',
    desc: 'Unified operations software for schools, textile mills, inventory tracking, and automated GST billing.',
    tags: ['Inventory & Billing', 'Role Access'],
  },
]

const deliveredDomains = [
  'School Management',
  'Mills & Inventory',
  'Lab & Billing Software',
  'Matrimony Sites',
]

const selectedWork = [
  {
    id: 'diya',
    title: 'Diya Matrimony',
    category: 'Matrimony Platform · Web App',
    url: 'https://diyamatrimony.in/',
    displayUrl: 'diyamatrimony.in',
    desc: 'Online matchmaking and marriage bureau platform connecting brides and grooms with verified profiles and smart search.',
    type: 'web',
    theme: 'diya',
    featured: true,
    badge: 'Matrimony Portal',
    headline: 'Find Your Perfect Match',
    chips: ['Verified Profiles', 'Smart Match'],
  },
  {
    id: 'chithode',
    title: 'Chithode Happy Kids',
    category: 'Playschool & Pre-KG · Website',
    url: 'https://chithodehappykids.com/',
    displayUrl: 'chithodehappykids.com',
    desc: 'Early childhood learning center, pre-KG, and daycare website designed for parents in Chithode, Erode.',
    type: 'web',
    theme: 'kids',
    featured: true,
    badge: 'Education',
    headline: 'Joyful Early Learning',
    chips: ['Admissions', 'Parent Info'],
  },
  {
    id: 'sabari',
    title: 'Sabari Events',
    category: 'Luxury Wedding & Events · Website',
    url: 'https://sabarievents.in/',
    displayUrl: 'sabarievents.in',
    desc: 'Full-service luxury wedding decoration, heritage styling, catering, and photography showcase in Erode.',
    type: 'web',
    theme: 'sabari',
    badge: 'Luxury Events',
    headline: 'Heritage Wedding Decor',
    chips: ['Event Gallery', 'Booking'],
  },
  {
    id: 'shrieelaxmi',
    title: 'Shriee Laxmi Group',
    category: 'Corporate & Agro Trading · Website',
    url: 'https://shrieelaxmi.in/',
    displayUrl: 'shrieelaxmi.in',
    desc: 'Corporate business presence covering agro-commodities, wholesale distribution, and feed operations across Tamil Nadu.',
    type: 'web',
    theme: 'laxmi',
    badge: 'Corporate Group',
    headline: 'Agro & Wholesale Excellence',
    chips: ['Trading', 'Distribution'],
  },
  {
    id: 'tnhappykids',
    title: 'TN Happy Kids',
    category: 'Android App · Google Play',
    url: 'https://play.google.com/store/search?q=tnhappykids&c=apps&hl=en',
    displayUrl: 'play.google.com',
    desc: 'Preschool and student engagement mobile app connecting parents, teachers, and daily school updates.',
    type: 'app',
    theme: 'tnapp',
    badge: 'Google Play',
    headline: 'School & Parent App',
    chips: ['Android App', 'School Sync'],
  },
]

const ourProducts = [
  {
    id: 'resumeelite',
    title: 'ResumeElite',
    pkg: 'com.resumeelite.app',
    category: 'Career & CV Maker · Android App',
    url: 'https://play.google.com/store/apps/details?id=com.resumeelite.app&hl=en',
    desc: 'Build clean, ATS-friendly resumes step-by-step on mobile with modern templates and instant PDF export.',
    theme: 'resume',
    highlights: ['ATS Templates', 'Instant PDF', 'Mobile Builder'],
  },
  {
    id: 'tracksy',
    title: 'Tracksy',
    pkg: 'com.dineshmahidev.tracksy',
    category: 'Smart Tracking · Android App',
    url: 'https://play.google.com/store/apps/details?id=com.dineshmahidev.tracksy&hl=en',
    desc: 'Focused daily tracking and productivity companion app engineered by ThroneTech Solutions for fast mobile workflows.',
    theme: 'tracksy',
    highlights: ['Real-Time Sync', 'Clean Analytics', 'Lightweight UI'],
  },
]

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Workflow',
    desc: 'We understand your business workflow — whether it is a school, mill, lab, or online platform.',
  },
  {
    step: '02',
    title: 'UI/UX & Architecture',
    desc: 'Clean, modern screens designed so your staff and customers can use the software without confusion.',
  },
  {
    step: '03',
    title: 'Build & Real Testing',
    desc: 'Engineered across Web, Android, and offline-capable Desktop apps with accurate billing and inventory.',
  },
  {
    step: '04',
    title: 'Launch & Local Support',
    desc: 'Smooth rollout, team onboarding, and responsive local support whenever your business needs updates.',
  },
]

const whatsappTemplates = [
  {
    label: 'Website / Matrimony Portal',
    text: 'Hi ThroneTech Solutions, I want to build a Website / Matrimony Portal. Can we discuss?',
  },
  {
    label: 'Mobile App (Android / iOS)',
    text: 'Hi ThroneTech Solutions, I need a Mobile App for my business. Please share details.',
  },
  {
    label: 'Billing / Lab Desktop Software',
    text: "Hi ThroneTech Solutions, I'm looking for Billing / Lab Desktop Software with local support.",
  },
  {
    label: 'School / Mill Inventory ERP',
    text: 'Hi ThroneTech Solutions, I need School Management / Mills Inventory ERP software.',
  },
  {
    label: 'Book an Appointment',
    text: 'Hi ThroneTech Solutions, I would like to book an appointment to discuss my project.',
  },
]

const navLinks = ['Home', 'Services', 'About Us', 'Work', 'Products', 'Contact']

const heroServices = ['Web Design', 'Development', 'Branding', 'Content & Creative']

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('Home')
  const [previewProject, setPreviewProject] = useState(null)
  const [contactForm, setContactForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState({ state: 'idle', message: '' })
  const [waOpen, setWaOpen] = useState(false)
  const [waCustomMsg, setWaCustomMsg] = useState('')

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY || ''

  const handleContactSubmit = async e => {
    e.preventDefault()
    if (!web3FormsKey) {
      setFormStatus({
        state: 'error',
        message: 'Form key is not configured yet. Please add VITE_WEB3FORMS_KEY in your .env file.',
      })
      return
    }

    setFormStatus({ state: 'submitting', message: '' })
    try {
      const formData = new FormData(e.currentTarget)
      formData.set('access_key', web3FormsKey)
      formData.set('subject', `New Project Inquiry from ${contactForm.name.trim() || 'Website'}`)
      formData.set('from_name', 'ThroneTech Solutions Website')

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()

      if (data.success) {
        setFormStatus({
          state: 'success',
          message: 'Thank you! Your message has been sent successfully. We will get back to you soon.',
        })
        setContactForm({ name: '', phone: '', email: '', message: '' })
      } else {
        setFormStatus({
          state: 'error',
          message: data.message || 'Unable to send right now. Please try WhatsApp or email directly.',
        })
      }
    } catch {
      setFormStatus({
        state: 'error',
        message: 'Network error while sending. Please try WhatsApp or email directly.',
      })
    }
  }

  const whatsappUrl = `https://wa.me/919361229641?text=${encodeURIComponent(
    contactForm.message.trim()
      ? `Hi ThroneTech Solutions, I'm ${contactForm.name || 'interested in a project'}${contactForm.phone ? ` (${contactForm.phone})` : ''}. ${contactForm.message}`
      : 'Hi ThroneTech Solutions, I would like to discuss a project.'
  )}`

  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#home" className="logo" onClick={() => setActiveNav('Home')}>
            <img src="/images/logo-transparent.png" alt="ThroneTech Solutions logo" className="logo-img" />
            <span>ThroneTech Solutions</span>
          </a>
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navLinks.map(l => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
                className={`nav-pill ${activeNav === l ? 'active' : ''}`}
                onClick={() => {
                  setActiveNav(l)
                  setMenuOpen(false)
                }}
              >
                {l}
              </a>
            ))}
          </nav>
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-bg" />
        <div className="hero-portrait-wrap" aria-hidden="true">
          <img src="/images/hero-portrait.png" alt="" className="throne-img" />
        </div>

        <div className="container hero-inner">
          {/* TOP ROW */}
          <div className="hero-top">
            <div className="hero-intro">
              <p className="hero-desc">
                A digital agency creating bold designs and strategies that help brands grow.
              </p>
              <div className="cta-group">
                <a href="#contact" className="btn btn-primary hero-cta-btn">
                  Book an Appointment
                </a>
                <a href="#contact" className="cta-arrow-btn" aria-label="Book an Appointment">
                  ↗
                </a>
              </div>
            </div>

            <div className="hero-right">
              <div className="service-pills">
                {heroServices.map(s => (
                  <span key={s} className="pill service-pill">
                    <span className="pill-dot" />
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CENTER HEADLINE */}
          <div className="hero-headline-wrap">
            <h1 className="hero-title">CREATIVE AGENCY</h1>
          </div>

          {/* BOTTOM ROW */}
          <div className="hero-bottom">
            <div className="hero-cards">
              <div className="mini-portrait-card">
                <img src="/images/hero-portrait.png" alt="ThroneTech Solutions Creative" className="mini-portrait-img" />
              </div>
              <div className="stat-glass-card">
                <span className="stat-label">Delivered</span>
                <strong className="stat-value">30+</strong>
                <span className="stat-sub">Client Projects</span>
              </div>
            </div>

            <div className="hero-rating-block">
              <div className="rating-top">
                <span className="hero-status-pill">
                  <span className="status-dot" />
                  Custom Software &amp; Apps
                </span>
                <div className="avatars">
                  <span className="av av-1" />
                  <span className="av av-2" />
                  <span className="av av-3" />
                  <span className="av av-4" />
                  <span className="av-badge">12+</span>
                </div>
              </div>
              <div className="rating-bottom">
                <span className="rating-score">2+ Yrs</span>
                <span className="rating-sub">
                  12+ Happy Clients
                  <br />
                  Web, Mobile &amp; ERP
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section solutions-section">
        <div className="container">
          <div className="solutions-header">
            <div>
              <span className="eyebrow-pill">
                <span className="pill-dot" />
                Our Solutions
              </span>
              <h2 className="section-title">Software Built for Real-World Operations</h2>
            </div>
            <div className="solutions-header-right">
              <p className="section-sub">
                From mobile and desktop apps to custom CRM, ERP, and web platforms — tailored to
                help your business run faster and smarter.
              </p>
              <a href="#contact" className="solutions-cta-link">
                Discuss Your Project <span className="arrow">↗</span>
              </a>
            </div>
          </div>

          <div className="services-bento">
            {services.map(s => (
              <div
                key={s.title}
                className={`service-card ${s.featured ? 'service-card--featured' : ''}`}
              >
                <div className="service-card-top">
                  <div className="service-icon-box">
                    <img src={s.icon} alt={s.title} />
                  </div>
                  <div className="service-meta-right">
                    <span className="service-num">{s.num}</span>
                    <a href="#contact" className="service-arrow" aria-label={`Inquire about ${s.title}`}>
                      ↗
                    </a>
                  </div>
                </div>

                <div className="service-card-body">
                  <span className="service-sub-tag">{s.sub}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>

                <div className="service-tags">
                  {s.tags.map(tag => (
                    <span key={tag} className="service-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about-us" className="section about">
        <div className="container about-grid">
          <div className="about-content">
            <span className="eyebrow-pill">
              <span className="pill-dot" />
              About Us
            </span>
            <h2 className="section-title">ThroneTech Solutions — Practical Tech That Scales</h2>
            <p className="section-sub">
              We are a passionate software team building reliable, easy-to-use digital products for
              growing businesses. Over the past 2+ years, we have partnered with 12+ clients and
              delivered 30+ real-world projects across industries.
            </p>
            <p className="about-detail">
              From complete <strong>School Management</strong> systems and{' '}
              <strong>Mills &amp; Inventory</strong> platforms to{' '}
              <strong>Lab &amp; Billing software</strong> and custom{' '}
              <strong>Matrimony sites</strong>, we turn everyday workflows into clean, dependable
              software.
            </p>

            <div className="domain-pills">
              {deliveredDomains.map(d => (
                <span key={d} className="pill domain-pill">
                  <span className="pill-dot" />
                  {d}
                </span>
              ))}
            </div>

            <div className="stats">
              <div className="stat-box">
                <span className="stat-num">2+</span>
                <span className="stat-text">Years Experience</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">30+</span>
                <span className="stat-text">Client Projects</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">12+</span>
                <span className="stat-text">Happy Clients</span>
              </div>
            </div>
          </div>
          <div className="about-visual">
            <div className="about-glow" />
            <img src="/images/throne-transparent.png" alt="ThroneTech Solutions" className="about-img" />
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="section work-section">
        <div className="container">
          <div className="solutions-header">
            <div>
              <span className="eyebrow-pill">
                <span className="pill-dot" />
                Selected Work
              </span>
              <h2 className="section-title">Client Websites &amp; Live Apps</h2>
            </div>
            <div className="solutions-header-right">
              <p className="section-sub">
                Real client platforms launched across matrimony, education, luxury events, and
                corporate trading.
              </p>
            </div>
          </div>

          <div className="work-bento">
            {selectedWork.map(item => (
              <article
                key={item.id}
                className={`work-card ${item.featured ? 'work-card--featured' : ''}`}
              >
                <div className={`work-thumb work-thumb--${item.theme}`}>
                  {item.type === 'web' ? (
                    <div className="browser-mockup">
                      <div className="browser-bar">
                        <div className="browser-dots">
                          <span /><span /><span />
                        </div>
                        <div className="browser-url">{item.displayUrl}</div>
                      </div>
                      <div className="browser-canvas">
                        <span className="mockup-badge">{item.badge}</span>
                        <div className="mockup-title">{item.headline}</div>
                        <div className="mockup-skeleton">
                          <span className="skel-line" />
                          <span className="skel-line short" />
                        </div>
                        <div className="mockup-chips">
                          {item.chips.map(c => (
                            <span key={c} className="mockup-chip">{c}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="phone-mockup">
                      <div className="phone-notch" />
                      <div className="phone-screen">
                        <span className="play-pill">▶ Google Play</span>
                        <div className="phone-app-title">{item.title}</div>
                        <div className="phone-app-sub">{item.headline}</div>
                        <div className="phone-bars">
                          <span /><span />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="work-meta">
                  <div className="work-meta-top">
                    <div>
                      <span className="work-category">{item.category}</span>
                      <h3>{item.title}</h3>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="service-arrow"
                      aria-label={`Open ${item.title}`}
                    >
                      ↗
                    </a>
                  </div>
                  <p className="work-desc">{item.desc}</p>
                  <div className="work-actions">
                    {item.type === 'web' && (
                      <button
                        type="button"
                        className="work-btn work-btn--ghost"
                        onClick={() => setPreviewProject(item)}
                      >
                        Live Preview
                      </button>
                    )}
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-btn work-btn--primary"
                    >
                      {item.type === 'app' ? 'View on Play Store ↗' : 'Visit Website ↗'}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* OUR PRODUCTS */}
          <div id="products" className="products-block">
            <div className="products-header">
              <div>
                <span className="eyebrow-pill">
                  <span className="pill-dot" />
                  Our Products
                </span>
                <h2 className="section-title">Built In-House by ThroneTech Solutions</h2>
              </div>
              <p className="section-sub">
                Our own Android products published on Google Play, crafted for everyday productivity.
              </p>
            </div>

            <div className="products-grid">
              {ourProducts.map(prod => (
                <article key={prod.id} className="product-card">
                  <div className={`product-thumb product-thumb--${prod.theme}`}>
                    <div className="product-phone">
                      <div className="phone-notch" />
                      <div className="product-phone-body">
                        <span className="play-pill">▶ Google Play</span>
                        <div className="product-phone-name">{prod.title}</div>
                        <div className="product-phone-pkg">{prod.pkg}</div>
                        <div className="product-ui-bars">
                          <span /><span /><span />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="product-body">
                    <span className="work-category">{prod.category}</span>
                    <h3>{prod.title}</h3>
                    <p className="work-desc">{prod.desc}</p>
                    <div className="service-tags">
                      {prod.highlights.map(h => (
                        <span key={h} className="service-tag">{h}</span>
                      ))}
                    </div>
                    <div className="work-actions">
                      <a
                        href={prod.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-btn work-btn--primary"
                      >
                        Get on Google Play ↗
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LIVE IFRAME PREVIEW MODAL */}
      {previewProject && (
        <div className="preview-modal-backdrop" onClick={() => setPreviewProject(null)}>
          <div className="preview-modal" onClick={e => e.stopPropagation()}>
            <div className="preview-modal-bar">
              <div className="preview-modal-info">
                <strong>{previewProject.title}</strong>
                <span>{previewProject.url}</span>
              </div>
              <div className="preview-modal-actions">
                <a
                  href={previewProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-btn work-btn--primary"
                >
                  Open in New Tab ↗
                </a>
                <button
                  type="button"
                  className="work-btn work-btn--ghost"
                  onClick={() => setPreviewProject(null)}
                >
                  Close ✕
                </button>
              </div>
            </div>
            <iframe
              src={previewProject.url}
              title={previewProject.title}
              className="preview-iframe"
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* PROCESS */}
      <section id="process" className="section process-section">
        <div className="container">
          <div className="solutions-header">
            <div>
              <span className="eyebrow-pill">
                <span className="pill-dot" />
                How We Work
              </span>
              <h2 className="section-title">From Idea to Reliable Software</h2>
            </div>
            <div className="solutions-header-right">
              <p className="section-sub">
                A straightforward 4-step process focused on clear communication, clean design, and
                dependable post-launch support.
              </p>
            </div>
          </div>

          <div className="process-grid">
            {processSteps.map(p => (
              <div key={p.step} className="process-card">
                <span className="process-step">{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow-pill">
              <span className="pill-dot" />
              Contact Us
            </span>
            <h2 className="section-title">Let&apos;s Build Your Next Project</h2>
            <p className="section-sub">
              Need a website, mobile app, billing/lab software, or custom ERP? Reach out directly via
              call, WhatsApp, or email.
            </p>
            <div className="contact-cards">
              <a href="mailto:dinesh.mahi.dev@gmail.com" className="contact-item-card">
                <span className="contact-item-label">Email Us</span>
                <strong>dinesh.mahi.dev@gmail.com</strong>
              </a>
              <a href="tel:+919361229641" className="contact-item-card">
                <span className="contact-item-label">Call / Phone</span>
                <strong>+91 93612 29641</strong>
              </a>
              <a
                href="https://wa.me/919361229641"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item-card contact-item-card--accent"
              >
                <span className="contact-item-label">WhatsApp</span>
                <strong>Chat on +91 93612 29641 ↗</strong>
              </a>
              <div className="contact-item-card">
                <span className="contact-item-label">Service Region</span>
                <strong>Tamil Nadu, India (Local &amp; Remote Support)</strong>
              </div>
            </div>
          </div>

          <form
            className="contact-form"
            action="https://api.web3forms.com/submit"
            method="POST"
            onSubmit={handleContactSubmit}
          >
            <input type="hidden" name="access_key" value={web3FormsKey} />
            <input
              type="text"
              name="name"
              placeholder="Your name"
              required
              value={contactForm.name}
              onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))}
            />
            <input
              type="tel"
              name="phone"
              inputMode="tel"
              placeholder="Your phone number *"
              pattern="[0-9+\-\s()]{8,16}"
              title="Enter a valid phone number (at least 8 digits)"
              required
              value={contactForm.phone}
              onChange={e => setContactForm(f => ({ ...f, phone: e.target.value }))}
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              required
              value={contactForm.email}
              onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))}
            />
            <textarea
              name="message"
              placeholder="Tell us about your project (Website, App, Billing, School/Mill ERP...)"
              rows={4}
              required
              value={contactForm.message}
              onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))}
            />
            <div className="contact-form-actions">
              <button
                className="btn btn-primary"
                type="submit"
                disabled={formStatus.state === 'submitting'}
              >
                {formStatus.state === 'submitting' ? 'Sending...' : 'Submit Form'}{' '}
                <span className="arrow">↗</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Send on WhatsApp ↗
              </a>
            </div>
            {formStatus.message && (
              <p className={`form-note form-note--${formStatus.state}`}>
                {formStatus.message}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img src="/images/logo-transparent.png" alt="" className="logo-img small" />
            <span>ThroneTech Solutions</span>
          </div>
          <div className="footer-links">
            {navLinks.map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}>
                {l}
              </a>
            ))}
          </div>
          <div className="footer-contact-links">
            <a href="mailto:dinesh.mahi.dev@gmail.com">dinesh.mahi.dev@gmail.com</a>
            <span>·</span>
            <a href="tel:+919361229641">+91 93612 29641</a>
          </div>
          <div className="footer-copy">© 2026 ThroneTech Solutions. All rights reserved.</div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP WIDGET */}
      <div className="wa-widget">
        {waOpen && (
          <div className="wa-popup" role="dialog" aria-label="WhatsApp quick chat">
            <div className="wa-popup-header">
              <div className="wa-popup-brand">
                <img src="/images/logo-transparent.png" alt="" className="wa-popup-logo" />
                <div>
                  <strong>ThroneTech Solutions</strong>
                  <span className="wa-status">● Typically replies fast</span>
                </div>
              </div>
              <button
                type="button"
                className="wa-close-btn"
                onClick={() => setWaOpen(false)}
                aria-label="Close WhatsApp popup"
              >
                ✕
              </button>
            </div>

            <div className="wa-popup-body">
              <div className="wa-greeting">
                Hi! Select a quick template below to start a direct WhatsApp chat with us:
              </div>
              <div className="wa-templates">
                {whatsappTemplates.map(tpl => (
                  <a
                    key={tpl.label}
                    href={`https://wa.me/919361229641?text=${encodeURIComponent(tpl.text)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wa-template-btn"
                  >
                    <span>{tpl.label}</span>
                    <span className="wa-tpl-arrow">↗</span>
                  </a>
                ))}
              </div>
            </div>

            <form
              className="wa-custom-form"
              onSubmit={e => {
                e.preventDefault()
                const msg = waCustomMsg.trim() || 'Hi ThroneTech Solutions, I want to discuss a project.'
                window.open(
                  `https://wa.me/919361229641?text=${encodeURIComponent(msg)}`,
                  '_blank',
                  'noopener,noreferrer'
                )
              }}
            >
              <input
                type="text"
                placeholder="Or type your message..."
                value={waCustomMsg}
                onChange={e => setWaCustomMsg(e.target.value)}
              />
              <button type="submit" aria-label="Send WhatsApp message">
                ↗
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          className={`wa-fab ${waOpen ? 'open' : ''}`}
          onClick={() => setWaOpen(v => !v)}
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 32 32" className="wa-fab-icon" aria-hidden="true">
            <path
              fill="currentColor"
              d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.3.6 4.54 1.74 6.52L3 29l6.66-1.74A12.94 12.94 0 0 0 16.04 29C23.22 29 29 23.18 29 16S23.22 3 16.04 3zm7.58 18.38c-.32.9-1.88 1.72-2.6 1.82-.68.1-1.54.14-2.48-.16-.58-.18-1.32-.44-2.26-.84-3.98-1.72-6.58-5.74-6.78-6.02-.2-.26-1.62-2.16-1.62-4.12s1.02-2.92 1.38-3.32c.36-.4.8-.5 1.06-.5h.76c.24 0 .56-.08.88.68.32.78 1.1 2.7 1.2 2.9.1.2.16.44.04.7-.12.26-.2.42-.38.64-.18.22-.38.48-.54.64-.18.18-.36.38-.16.74.2.36.9 1.48 1.94 2.4 1.34 1.2 2.46 1.56 2.82 1.74.36.18.56.14.78-.1.22-.24.9-1.06 1.14-1.42.24-.36.48-.3.8-.18.32.12 2.08.98 2.44 1.16.36.18.6.26.68.42.08.16.08.92-.24 1.82z"
            />
          </svg>
          <span className="wa-fab-label">{waOpen ? 'Close' : 'WhatsApp'}</span>
        </button>
      </div>
    </div>
  )
}
