
import { MessageCircle } from 'lucide-react';
import { business } from '../data/site';
import { whatsappUrl } from '../utils/whatsapp';
import { Logo } from './ui/Brand';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="page-width footer-top">
        <div className="footer-brand">
          <Logo light />
          <p>Mobile digital X-ray and doorstep services for home visits, clinics, OT, ICU, factories and pet clinics in Erode and nearby districts.</p>
          <a className="footer-wa" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" /> {business.whatsappDisplay}
          </a>
        </div>

        <nav className="footer-col" aria-label="Quick links">
          <h3>Quick links</h3>
          <a href="/about">About us</a>
          <a href="/services">Our services</a>
          <a href="/about">Why choose us</a>
          <a href="/faq">FAQ</a>
        </nav>

        <nav className="footer-col" aria-label="Our services">
          <h3>Our services</h3>
          <a href="/services">Home X-ray in Erode</a>
          <a href="/services">Mobile X-ray in Erode</a>
          <a href="/services">Bedside X-ray in Erode</a>
          <a href="/hospital-partners">Hospital X-ray support</a>
        </nav>

        <div className="footer-col">
          <h3>Service areas</h3>
          <a href="/service-areas">Erode &amp; nearby districts</a>
          <span className="footer-note">Exact coverage confirmed on enquiry</span>
        </div>

        <div className="footer-col">
          <h3>Contact</h3>
          <a href={business.phoneHref}>Call: {business.phoneDisplay}</a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp: {business.whatsappDisplay}</a>
          <a href="/appointment">Request an appointment</a>
        </div>
      </div>

      <div className="page-width footer-legal">
        <details id="privacy">
          <summary>Privacy Policy</summary>
          <p>Appointment enquiry details are used only to respond to your request and coordinate service availability. Please do not include sensitive medical records in the enquiry form or WhatsApp message.</p>
        </details>
        <details id="terms">
          <summary>Terms &amp; Conditions</summary>
          <p>All requests are enquiries only. Services are subject to clinical suitability, location and availability; an appointment is confirmed only when our team contacts you directly.</p>
        </details>
      </div>

      <div className="page-width footer-wordmark" aria-hidden="true">ERODE X-RAY</div>

      <div className="page-width footer-bottom">
        <p className="footer-tagline">Erode X-Ray – 20 Years of Experience, Bringing X-Ray Services to Your Doorstep.</p>
        <p>© {new Date().getFullYear()} Erode X-Ray. All rights reserved.</p>
        <p className="credits">
          Image credits: digital radiography photographs by Nahid.rajbd (CC BY-SA 4.0) and mobile X-ray unit and chest radiograph (CC0) via Wikimedia Commons; other photography via Unsplash.
        </p>
      </div>
    </footer>
  );
}
