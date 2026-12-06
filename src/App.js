import { useState } from 'react';
import './App.css';
import { erodeServiceTopics, faqs } from './data/faqs';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

const WHATSAPP_NUMBER = '919842799800';

const services = [
  {
    number: '01',
    title: 'Home doorstep X-ray',
    description:
      'Convenient X-ray imaging at home, subject to service availability and clinical suitability.',
    image:
      'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=960&q=85',
    alt: 'Healthcare professional speaking with a patient at home',
    icon: 'home',
  },
  {
    number: '02',
    title: 'Mobile X-ray services',
    description:
      'Mobile diagnostic imaging support designed to make X-ray services more accessible.',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=960&q=85',
    alt: 'Medical professional preparing diagnostic equipment',
    icon: 'scan',
  },
  {
    number: '03',
    title: 'Portable & bedside X-ray',
    description:
      'Bedside imaging support for patients who may find it difficult to travel to a facility.',
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=960&q=85',
    alt: 'Care professional providing patient-centred bedside support',
    icon: 'bed',
  },
  {
    number: '04',
    title: 'Hospital X-ray support',
    description:
      'Mobile imaging coordination for hospitals, clinics and healthcare facilities.',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=960&q=85',
    alt: 'Modern healthcare facility',
    icon: 'hospital',
  },
  {
    number: '05',
    title: 'Digital X-ray',
    description:
      'Digital radiographic imaging using suitable equipment, subject to availability.',
    image:
      'https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=960&q=85',
    alt: 'Digital medical imaging equipment in a clinical room',
    icon: 'image',
  },
  {
    number: '06',
    title: 'Chest & orthopaedic X-ray',
    description:
      'Imaging for chest and musculoskeletal examination based on a valid clinical referral.',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=960&q=85',
    alt: 'Clinician reviewing a diagnostic image',
    icon: 'plus',
  },
];

const benefits = [
  ['20', 'Years of experience', 'experience'],
  ['01', 'Convenient doorstep service', 'home'],
  ['02', 'Mobile imaging support', 'scan'],
  ['03', 'Home & bedside coordination', 'bed'],
];

const steps = [
  ['01', 'Contact us', 'Call or WhatsApp our team with your enquiry.'],
  ['02', 'Share your requirement', 'Tell us the requested service and location.'],
  ['03', 'Coordinate an appointment', 'We check availability and confirm the details.'],
  ['04', 'Imaging at the agreed location', 'Service is subject to suitability and availability.'],
];

const audience = [
  'Home patients',
  'Senior citizens',
  'Limited mobility',
  'Bedside patients',
  'Hospitals',
  'Clinics',
  'Nursing homes',
  'Healthcare facilities',
];

function Icon({ name, size = 22 }) {
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    bed: <><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" /><path d="M3 14h18M5 10V6h5a3 3 0 0 1 3 3v1M3 18v2M21 18v2" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    experience: <><path d="M12 8v4l3 2" /><circle cx="12" cy="12" r="9" /><path d="M8 3h8" /></>,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    hospital: <><path d="M3 21h18M5 21V5h14v16M9 21v-5h6v5M9 8h.01M15 8h.01M9 12h.01M15 12h.01" /><path d="M12 5V2m-2 2h4" /></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m21 15-5-5L5 20" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    scan: <><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M4 12h16" /><path d="M8 9v6m4-6v6m4-6v6" /></>,
    whatsapp: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.1-4.7A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="M8.2 8.2c.4 2.2 2.5 4.3 4.7 4.7l1.1-1.1 2.3 1c-.2 1.6-1.4 2.2-2.8 2-3.2-.5-6.7-4-7.2-7.2-.2-1.4.4-2.6 2-2.8l1 2.3-1.1 1.1Z" /></>,
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] || paths.plus}
    </svg>
  );
}

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function SectionEyebrow({ children }) {
  return <p className="eyebrow">{children}</p>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [appointmentLink, setAppointmentLink] = useState('');
  const [partnershipLink, setPartnershipLink] = useState('');

  const closeMenu = () => setMenuOpen(false);

  function submitAppointment(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const message = [
      'Hello Erode X-Ray, I would like to enquire about an X-ray appointment.',
      '',
      `Patient name: ${data.get('patientName')}`,
      `Mobile number: ${data.get('mobile')}`,
      `Required X-ray service: ${data.get('service')}`,
      `Service type: ${data.get('serviceType')}`,
      `Address: ${data.get('address')}`,
      `Preferred date: ${data.get('date')}`,
      `Preferred time: ${data.get('time')}`,
      `Additional requirements: ${data.get('requirements') || 'None'}`,
      '',
      'I understand this is an enquiry and the appointment is not confirmed until your team contacts me.',
    ].join('\n');
    const link = whatsappUrl(message);
    setAppointmentLink(link);
    window.open(link, '_blank', 'noopener,noreferrer');
  }

  function submitPartnership(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      'Hello Erode X-Ray, I would like to enquire about healthcare facility partnership.',
      '',
      `Facility name: ${data.get('facilityName')}`,
      `Contact person: ${data.get('contactName')}`,
      `Mobile number: ${data.get('contactMobile')}`,
      `Facility type: ${data.get('facilityType')}`,
      `Message: ${data.get('partnershipMessage') || 'Please contact me.'}`,
    ].join('\n');
    const link = whatsappUrl(message);
    setPartnershipLink(link);
    window.open(link, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Erode X-Ray home">
          <span className="brand-mark"><Icon name="scan" size={23} /></span>
          <span className="brand-name">ERODE <b>X-RAY</b><small>MOBILE IMAGING SERVICES</small></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#why-us" onClick={closeMenu}>Why Erode X-Ray</a>
          <a href="#service-area" onClick={closeMenu}>Service area</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-whatsapp" href={whatsappUrl('Hello Erode X-Ray, I would like to enquire about your services.')} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" size={17} /> WhatsApp
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" role="img" aria-label="Healthcare professional providing attentive care in a bright clinical setting" />
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <div className="hero-copy">
              <p className="hero-kicker"><span /> MOBILE DIAGNOSTIC IMAGING · ERODE, TAMIL NADU</p>
              <h1>20 years of experience.<br />Home X-ray service in Erode, <em>at your doorstep.</em></h1>
              <p className="hero-description">
                Professional mobile X-ray services coordinated for your home, hospital or bedside — with care shaped around patient convenience.
              </p>
              <div className="hero-actions">
                <a className="button button-cyan" href="#appointment">Request an appointment <Icon name="arrow" size={18} /></a>
                <a className="button button-ghost" href={whatsappUrl('Hello Erode X-Ray, I would like to enquire about your services.')} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" size={18} /> WhatsApp us
                </a>
              </div>
              <div className="hero-proof">
                <span className="proof-star">✳</span>
                <span><b>20 YEARS</b><small>OF TRUSTED EXPERIENCE</small></span>
                <span className="proof-divider" />
                <span className="proof-note">Mobile imaging support<br />with a patient-first approach</span>
              </div>
            </div>
            <div className="hero-note">
              <span className="hero-note-dot" />
              <span><b>Care, made more accessible</b><small>Appointment coordination in Erode</small></span>
              <Icon name="arrow" size={18} />
            </div>
            <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
          </div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="page-width intro-grid">
            <div className="intro-visual">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1100&q=85"
                alt="Healthcare professional discussing care with a patient"
                loading="lazy"
              />
              <div className="image-caption"><span className="caption-line" /> A more considered approach to imaging</div>
              <div className="experience-stamp"><b>20</b><span>YEARS OF<br />EXPERIENCE</span></div>
            </div>
            <div className="intro-copy">
              <SectionEyebrow>ABOUT ERODE X-RAY <span>— 01</span></SectionEyebrow>
              <h2>Two decades of experience in <em>diagnostic imaging.</em></h2>
              <p className="body-lead">We believe access to imaging should feel straightforward, thoughtful and centred on the patient.</p>
              <p className="body-copy">Erode X-Ray brings mobile imaging support closer to patients through home and bedside service coordination. With 20 years of experience in X-ray services, our focus is on professional support, clear communication and helping make the process more convenient.</p>
              <div className="mission-vision">
                <div><span className="mini-icon"><Icon name="scan" size={19} /></span><div><h3>Our mission</h3><p>Make diagnostic imaging more accessible through convenient, patient-focused mobile X-ray services.</p></div></div>
                <div><span className="mini-icon"><Icon name="arrow" size={19} /></span><div><h3>Our vision</h3><p>Become a trusted mobile diagnostic imaging service provider across Erode and confirmed service areas.</p></div></div>
              </div>
              <a className="text-link" href="#services">Explore our services <Icon name="arrow" size={17} /></a>
            </div>
          </div>
        </section>

        <section className="experience-band">
          <div className="page-width">
            <div className="experience-heading">
              <SectionEyebrow>THE ERODE X-RAY DIFFERENCE <span>— 02</span></SectionEyebrow>
              <h2>Experience you can count on.<br /><em>Convenience that matters.</em></h2>
            </div>
            <div className="experience-grid">
              {benefits.map(([number, label, icon]) => (
                <div className="experience-item" key={label}>
                  <span className="experience-icon"><Icon name={icon} size={23} /></span>
                  <span className="experience-number">{number}<sup>{number === '20' ? '+' : ''}</sup></span>
                  <p>{label}</p>
                </div>
              ))}
            </div>
            <p className="experience-footnote">We share only what we can stand behind: two decades of experience and a commitment to accessible care.</p>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="page-width">
            <div className="section-heading">
              <div><SectionEyebrow>OUR SERVICES <span>— 03</span></SectionEyebrow><h2>Imaging support, <em>where you need it.</em></h2></div>
              <p>Explore our mobile and digital X-ray services. Every enquiry is coordinated based on clinical suitability and availability.</p>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-image-wrap">
                    <img src={service.image} alt={service.alt} loading="lazy" />
                    <span className="service-index">{service.number}</span>
                    <span className="service-icon"><Icon name={service.icon} size={21} /></span>
                  </div>
                  <div className="service-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#appointment" className="text-link">Enquire about this service <Icon name="arrow" size={16} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="erode-topics section-pad" aria-labelledby="erode-topics-title">
          <div className="page-width">
            <div className="section-heading">
              <div><SectionEyebrow>X-RAY SERVICES IN ERODE</SectionEyebrow><h2 id="erode-topics-title">Mobile X-ray services in Erode, <em>made convenient.</em></h2></div>
              <p>Erode X-Ray helps patients, families and healthcare facilities in Erode access home, bedside and mobile imaging support.</p>
            </div>
            <ul className="erode-topic-grid">
              {erodeServiceTopics.map(([title, text]) => (
                <li key={title}><h3>{title}</h3><p>{text}</p><a className="text-link" href="#appointment">Enquire now <Icon name="arrow" size={16} /></a></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="doorstep-section">
          <div className="doorstep-photo" role="img" aria-label="Care professional supporting a patient" />
          <div className="doorstep-content">
            <SectionEyebrow>DESIGNED AROUND YOU <span>— 04</span></SectionEyebrow>
            <h2>Why travel for an X-ray when <em>we can come to you?</em></h2>
            <p>Mobile X-ray services at home or bedside can make imaging more convenient for patients who find travelling difficult. Tell us what you need and our team will coordinate the next steps.</p>
            <div className="doorstep-features">
              {['Home visit imaging', 'Bedside convenience', 'Mobile X-ray equipment', 'Appointment coordination'].map((item) => (
                <span key={item}><Icon name="check" size={17} />{item}</span>
              ))}
            </div>
            <a className="button button-navy" href="#appointment">Request a home X-ray <Icon name="arrow" size={18} /></a>
            <small className="disclaimer">Subject to clinical suitability, service availability and appointment confirmation.</small>
          </div>
        </section>

        <section className="process-section section-pad">
          <div className="page-width">
            <div className="section-heading process-heading">
              <div><SectionEyebrow>HOW IT WORKS <span>— 05</span></SectionEyebrow><h2>A simple process.<br /><em>Thoughtfully coordinated.</em></h2></div>
              <p>From your first message to the agreed appointment, we’ll help make the process clear.</p>
            </div>
            <div className="process-grid">
              {steps.map(([number, title, description], index) => (
                <div className="process-step" key={number}>
                  <div className="step-top"><span className="step-number">{number}</span>{index < steps.length - 1 && <span className="step-line" />}</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="why-section section-pad" id="why-us">
          <div className="page-width why-layout">
            <div className="why-heading">
              <SectionEyebrow>WHY ERODE X-RAY <span>— 06</span></SectionEyebrow>
              <h2>Professional support, with <em>people at the centre.</em></h2>
              <p>We bring a considered and patient-centred approach to mobile imaging coordination.</p>
              <a className="text-link" href="#contact">Talk to our team <Icon name="arrow" size={17} /></a>
            </div>
            <div className="why-grid">
              {[
                ['experience', '20 years of experience', 'Two decades dedicated to X-ray services.'],
                ['home', 'Doorstep convenience', 'Mobile imaging support coordinated around patients.'],
                ['bed', 'Home & bedside support', 'An option for patients who may find travel difficult.'],
                ['clock', 'Appointment coordination', 'Availability is checked and confirmed with you.'],
                ['scan', 'Professional service', 'Clear communication from enquiry through coordination.'],
                ['pin', 'Local service presence', 'Based in Erode, Tamil Nadu, India.'],
              ].map(([icon, title, text]) => (
                <div className="why-card" key={title}><span className="why-icon"><Icon name={icon} size={22} /></span><h3>{title}</h3><p>{text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="audience-section">
          <div className="audience-image" role="img" aria-label="Healthcare team working together" />
          <div className="audience-content">
            <SectionEyebrow>WHO WE SUPPORT <span>— 07</span></SectionEyebrow>
            <h2>Care that meets people <em>where they are.</em></h2>
            <p>We coordinate mobile imaging enquiries for individuals and healthcare facilities.</p>
            <div className="audience-list">
              {audience.map((item, index) => <span key={item}><b>0{index + 1}</b>{item}</span>)}
            </div>
          </div>
        </section>

        <section className="partner-section section-pad" id="partners">
          <div className="page-width partner-layout">
            <div className="partner-copy">
              <SectionEyebrow>FOR HEALTHCARE FACILITIES <span>— 08</span></SectionEyebrow>
              <h2>Reliable mobile imaging support for <em>your facility.</em></h2>
              <p>Connect with Erode X-Ray to discuss mobile and bedside imaging service coordination for your hospital, clinic, nursing home or healthcare facility.</p>
              <div className="partner-tags"><span>Hospitals</span><span>Clinics</span><span>Nursing homes</span><span>Medical centres</span></div>
              <a className="text-link" href="#partnership-form">Partner with Erode X-Ray <Icon name="arrow" size={17} /></a>
            </div>
            <form className="partnership-form" id="partnership-form" onSubmit={submitPartnership}>
              <h3>Start a conversation</h3>
              <p>Share your details and we’ll connect via WhatsApp.</p>
              <label>Facility name<input name="facilityName" required autoComplete="organization" placeholder="Your organisation" /></label>
              <div className="form-two-col">
                <label>Contact person<input name="contactName" required autoComplete="name" placeholder="Full name" /></label>
                <label>Mobile number<input name="contactMobile" required type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number" placeholder="10-digit number" /></label>
              </div>
              <label>Facility type<select name="facilityType" required defaultValue=""><option value="" disabled>Select facility type</option><option>Hospital</option><option>Clinic</option><option>Nursing home</option><option>Medical centre</option><option>Other healthcare facility</option></select></label>
              <label>How can we help?<textarea name="partnershipMessage" rows="3" placeholder="Tell us briefly about your enquiry (optional)" /></label>
              <button className="button button-cyan form-submit" type="submit">Send partnership enquiry <Icon name="arrow" size={17} /></button>
              {partnershipLink && <p className="form-feedback" role="status">Your enquiry is ready. <a href={partnershipLink} target="_blank" rel="noreferrer">Open WhatsApp to send it</a>.</p>}
            </form>
          </div>
        </section>

        <section className="area-section section-pad" id="service-area">
          <div className="page-width area-layout">
            <div className="area-copy">
              <SectionEyebrow>SERVICE AREA <span>— 09</span></SectionEyebrow>
              <h2>Rooted in <em>Erode.</em></h2>
              <p>Our primary location is Erode, Tamil Nadu. Please contact us with your location so we can confirm whether service is available for your enquiry.</p>
              <div className="area-location"><span><Icon name="pin" size={21} /></span><div><b>Erode</b><small>Tamil Nadu, India · Primary service location</small></div><i>01</i></div>
              <p className="area-note">Service in other locations is not confirmed. Availability is checked individually when you enquire.</p>
              <a className="text-link" href="#appointment">Check service availability <Icon name="arrow" size={17} /></a>
            </div>
            <div className="area-visual">
              <div className="map-grid" aria-hidden="true"><span /><span /><span /><span /><span /></div>
              <div className="map-marker"><span className="marker-pulse" /><span className="marker-dot"><Icon name="pin" size={23} /></span><b>ERODE</b><small>TAMIL NADU, INDIA</small></div>
              <div className="map-label">SERVICE AREA <b>01 / PRIMARY</b></div>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq" aria-labelledby="faq-title">
          <div className="page-width faq-layout">
            <div>
              <SectionEyebrow>FREQUENTLY ASKED QUESTIONS</SectionEyebrow>
              <h2 id="faq-title">X-ray in Erode: <em>your questions answered.</em></h2>
              <p className="faq-intro">Can’t find what you’re looking for? <a href="#contact">Contact our team</a>.</p>
            </div>
            <div className="faq-list">
              {faqs.map(({ question, answer }) => (
                <details key={question}><summary>{question}</summary><p>{answer}</p></details>
              ))}
            </div>
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        </section>

        <section className="appointment-section section-pad" id="appointment">
          <div className="page-width appointment-layout">
            <div className="appointment-copy">
              <SectionEyebrow>APPOINTMENT ENQUIRY <span>— 10</span></SectionEyebrow>
              <h2>Let’s make your next step <em>easier.</em></h2>
              <p>Tell us what you need. We’ll check service availability and get back to you to coordinate an appointment.</p>
              <div className="appointment-contact">
                <a href="tel:+919842799800"><span><Icon name="phone" size={19} /></span><div><small>Call us</small><b>+91 98427 99800</b></div><Icon name="arrow" size={17} /></a>
                <a href={whatsappUrl('Hello Erode X-Ray, I would like to enquire about a home X-ray appointment.')} target="_blank" rel="noreferrer"><span><Icon name="whatsapp" size={20} /></span><div><small>WhatsApp us</small><b>Chat with our team</b></div><Icon name="arrow" size={17} /></a>
              </div>
              <div className="privacy-note"><Icon name="check" size={17} /><span>Please share only details needed to coordinate your appointment. Avoid sending sensitive medical records over WhatsApp.</span></div>
            </div>
            <form className="appointment-form" onSubmit={submitAppointment}>
              <div className="form-heading"><div><span>01 — 08</span><h3>Appointment details</h3></div><span className="required-note">* Required fields</span></div>
              <div className="form-two-col">
                <label>Patient name *<input name="patientName" required autoComplete="name" placeholder="Full name" /></label>
                <label>Mobile number *<input name="mobile" required type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number" placeholder="10-digit number" /></label>
              </div>
              <div className="form-two-col">
                <label>Required X-ray service *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(({ title }) => <option key={title}>{title}</option>)}</select></label>
                <label>Service type *<select name="serviceType" required defaultValue=""><option value="" disabled>Select location type</option><option>Home</option><option>Hospital</option><option>Bedside</option></select></label>
              </div>
              <label>Complete address *<textarea name="address" required rows="2" autoComplete="street-address" placeholder="Street, area, city and PIN code" /></label>
              <div className="form-two-col">
                <label>Preferred date *<input name="date" type="date" required min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)} /></label>
                <label>Preferred time *<select name="time" required defaultValue=""><option value="" disabled>Select a time</option><option>Morning (9 am – 12 pm)</option><option>Afternoon (12 pm – 4 pm)</option><option>Evening (4 pm – 7 pm)</option><option>Flexible</option></select></label>
              </div>
              <label>Additional requirements<textarea name="requirements" rows="2" placeholder="Optional — please avoid sharing sensitive medical details" /></label>
              <button className="button button-navy form-submit" type="submit">Continue with WhatsApp <Icon name="whatsapp" size={19} /></button>
              <p className="form-disclaimer">Your enquiry is not an appointment confirmation. Our team will check availability and confirm with you.</p>
              {appointmentLink && <p className="form-feedback" role="status">Your enquiry is ready in WhatsApp. Send the message to submit your request. <a href={appointmentLink} target="_blank" rel="noreferrer">Open WhatsApp</a>. Appointment is pending confirmation.</p>}
            </form>
          </div>
        </section>

        <section className="contact-strip" id="contact">
          <div className="page-width contact-strip-inner">
            <div><SectionEyebrow>CONTACT ERODE X-RAY <span>— 11</span></SectionEyebrow><h2>Here when you’re ready to talk.</h2><p>Erode, Tamil Nadu, India · Service availability confirmed on enquiry</p></div>
            <div className="contact-strip-actions"><a className="button button-cyan" href="tel:+919842799800"><Icon name="phone" size={18} /> Call +91 98427 99800</a><a className="button button-ghost" href={whatsappUrl('Hello Erode X-Ray, I would like to enquire about your services.')} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={18} /> WhatsApp</a></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand">
            <a className="brand brand-light" href="#home"><span className="brand-mark"><Icon name="scan" size={23} /></span><span className="brand-name">ERODE <b>X-RAY</b><small>MOBILE IMAGING SERVICES</small></span></a>
            <p>20 years of experience, bringing professional X-ray services closer to your home and bedside.</p>
            <a className="footer-contact-link" href="https://wa.me/919842799800" target="_blank" rel="noreferrer"><Icon name="whatsapp" size={18} /> +91 98427 99800</a>
          </div>
          <div className="footer-column"><h3>Explore</h3><a href="#about">About us</a><a href="#services">Our services</a><a href="#why-us">Why choose us</a><a href="#service-area">Service area</a><a href="#faq">FAQ</a></div>
          <div className="footer-column"><h3>Services</h3><a href="#services">Home X-ray in Erode</a><a href="#services">Mobile X-ray in Erode</a><a href="#services">Bedside X-ray in Erode</a><a href="#partners">Hospital X-ray support</a></div>
          <div className="footer-column"><h3>Get in touch</h3><a href="tel:+919842799800">Call our team</a><a href="https://wa.me/919842799800" target="_blank" rel="noreferrer">WhatsApp us</a><a href="#appointment">Request an appointment</a><span>Erode, Tamil Nadu, India</span></div>
        </div>
        <div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Erode X-Ray. All rights reserved.</span><div><a href="#privacy">Privacy</a><a href="#terms">Terms</a></div><span className="footer-tagline">20 years of experience. Imaging, made more accessible.</span></div>
        <div className="footer-legal page-width">
          <details id="privacy"><summary>Privacy notice</summary><p>Appointment enquiry details are used only to respond to your request and coordinate service availability. Please do not include sensitive medical records in the enquiry form or WhatsApp message.</p></details>
          <details id="terms"><summary>Service terms</summary><p>All requests are enquiries only. Services are subject to clinical suitability, location and availability; an appointment is confirmed only when our team contacts you directly.</p></details>
        </div>
      </footer>
      <a className="mobile-booking" href="#appointment">Request an X-ray <Icon name="arrow" size={18} /></a>
    </div>
  );
}

export default App;
