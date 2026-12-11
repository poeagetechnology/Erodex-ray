import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { business } from '../data/site';
import { whatsappUrl } from '../utils/whatsapp';
import { Eyebrow } from './ui/Brand';
import Button from './ui/Button';
import { Reveal, Stagger, StaggerItem } from './ui/Reveal';

function Detail({ icon: Icon, label, children }) {
  return (
    <StaggerItem as="li" className="detail">
      <span className="detail-icon"><Icon size={20} aria-hidden="true" /></span>
      <div><small>{label}</small>{children}</div>
    </StaggerItem>
  );
}

export default function ContactSection() {
  const { email, hours, address, mapsEmbedUrl } = business;
  const pending = <span className="pending">To be confirmed</span>;

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="page-width">
        <div className="section-head">
          <div>
            <Reveal><Eyebrow index="13">Contact Erode X-Ray</Eyebrow></Reveal>
            <Reveal as="h2" id="contact-title" className="display-lg" delay={0.05}>
              Here when you’re <em>ready to talk.</em>
            </Reveal>
          </div>
          <Reveal className="contact-ctas" delay={0.1}>
            <Button href={business.phoneHref} variant="primary" icon={<Phone size={17} aria-hidden="true" />}>Call Now</Button>
            <Button href={whatsappUrl()} variant="outline" icon={<MessageCircle size={17} aria-hidden="true" />}>WhatsApp Now</Button>
            <Button href="/appointment" variant="cyan-solid">
              Request Appointment
            </Button>
          </Reveal>
        </div>

        <div className="contact-grid">
          <Stagger as="ul" className="details" stagger={0.07}>
            <Detail icon={Phone} label="Phone"><a href={business.phoneHref}>{business.phoneDisplay}</a></Detail>
            <Detail icon={MessageCircle} label="WhatsApp"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{business.whatsappDisplay}</a></Detail>
            <Detail icon={Mail} label="Email">{email ? <a href={`mailto:${email}`}>{email}</a> : pending}</Detail>
            <Detail icon={MapPin} label="Location"><span>{address || business.location}</span></Detail>
            <Detail icon={Clock} label="Service information">{hours ? <span>{hours}</span> : <span>24×7 enquiry access · Call to confirm service availability</span>}</Detail>
          </Stagger>

          <Reveal className="map-card" delay={0.1}>
            {mapsEmbedUrl ? (
              <iframe title="Erode X-Ray location on Google Maps" src={mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            ) : (
              <div className="map-placeholder">
                <span className="map-pin"><MapPin size={26} aria-hidden="true" /></span>
                <b>Google Maps</b>
                <p>An interactive map will appear here once the exact business location is supplied.</p>
                <a href={business.mapsSearchUrl} target="_blank" rel="noopener noreferrer">View Erode on Google Maps ↗</a>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
