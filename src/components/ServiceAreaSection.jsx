import { MapPin } from 'lucide-react';
import { business } from '../data/site';
import { Eyebrow } from './ui/Brand';
import Button from './ui/Button';
import { Reveal } from './ui/Reveal';

export default function ServiceAreaSection() {
  return (
    <section className="section area" id="service-area" aria-labelledby="area-title">
      <div className="page-width area-grid">
        <div className="area-copy">
          <Reveal><Eyebrow index="10">Service area</Eyebrow></Reveal>
          <Reveal as="h2" id="area-title" className="display-lg" delay={0.05}>
            Rooted in <em>Erode.</em>
          </Reveal>
          <Reveal as="p" className="lede" delay={0.1}>
            Our primary location is Erode, Tamil Nadu. Share your location when you enquire and we’ll confirm whether service is available.
          </Reveal>
          <Reveal className="area-location" delay={0.15}>
            <span className="area-pin"><MapPin size={20} aria-hidden="true" /></span>
            <div><b>Erode</b><small>Tamil Nadu, India · Primary service location</small></div>
            <i>01</i>
          </Reveal>
          <p className="fine-print">Service in other locations is not confirmed. Availability is checked individually when you enquire.</p>
          <Reveal delay={0.2}><Button href="#appointment" variant="outline">Check service availability</Button></Reveal>
        </div>

        <Reveal className="area-visual" delay={0.1}>
          <div className="area-rings" aria-hidden="true"><span /><span /><span /></div>
          <div className="area-marker">
            <span className="marker-ping" aria-hidden="true" />
            <span className="marker-core"><MapPin size={24} aria-hidden="true" /></span>
            <b>ERODE</b>
            <small>TAMIL NADU, INDIA</small>
          </div>
          <a className="area-maps" href={business.mapsSearchUrl} target="_blank" rel="noopener noreferrer">View Erode on Google Maps ↗</a>
        </Reveal>
      </div>
    </section>
  );
}
