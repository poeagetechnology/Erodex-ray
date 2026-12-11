import { ArrowUpRight, Building2, CalendarDays, CircleHelp, MessageCircle, Phone, ScanLine } from 'lucide-react';
import { business } from '../data/site';
import { whatsappUrl } from '../utils/whatsapp';

const visitorLinks = [
  { icon: ScanLine, label: 'Explore X-Ray services', detail: 'View home, mobile, bedside and digital imaging options.', href: '#services' },
  { icon: CalendarDays, label: 'Request an appointment', detail: 'Send your preferred date, time and location for confirmation.', href: '#appointment' },
  { icon: Building2, label: 'Hospital & clinic support', detail: 'Enquire about imaging support for healthcare facilities.', href: '#partners' },
  { icon: CircleHelp, label: 'Common questions', detail: 'Find answers about the service and appointment process.', href: '#faq' },
  { icon: Phone, label: 'Call Erode X-Ray', detail: `Call ${business.phoneDisplay} to confirm service availability.`, href: business.phoneHref },
  { icon: MessageCircle, label: 'WhatsApp enquiry', detail: `WhatsApp ${business.whatsappDisplay} any time to send an enquiry.`, href: whatsappUrl(), external: true },
];

export default function VisitorHub() {
  return (
    <section className="visitor-hub" aria-labelledby="visitor-hub-title">
      <div className="page-width">
        <div className="visitor-hub-head">
          <div>
            <span className="visitor-hub-kicker"><i aria-hidden="true" /> WEBSITE ENQUIRIES AVAILABLE 24/7</span>
            <h2 id="visitor-hub-title">Your Erode X-Ray <em>visitor hub.</em></h2>
            <p>Explore mobile digital X-ray options for home visits, clinics, OT, ICU, factories and pet clinics. Enquiries can be sent at any time; our team confirms service arrangements.</p>
          </div>
          <span className="visitor-hub-status"><span /> Online information &amp; enquiry access</span>
        </div>

        <div className="visitor-hub-grid">
          {visitorLinks.map(({ icon: Icon, label, detail, href, external }) => (
            <a className="visitor-hub-card" href={href} key={label} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
              <span className="visitor-hub-icon"><Icon size={20} aria-hidden="true" /></span>
              <span className="visitor-hub-card-copy"><b>{label}</b><small>{detail}</small></span>
              <ArrowUpRight className="visitor-hub-arrow" size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
        <p className="visitor-hub-note">The poster advertises 24×7 non-stop service. Please call or WhatsApp to confirm service availability for your location and requirement.</p>
      </div>
    </section>
  );
}
