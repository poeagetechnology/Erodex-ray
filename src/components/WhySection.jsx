import { Building2, CalendarClock, Home, Layers, ScanLine, ShieldCheck } from 'lucide-react';
import { Eyebrow } from './ui/Brand';
import { Reveal, Stagger, StaggerItem } from './ui/Reveal';

const reasons = [
  [Layers, '20 Years of Experience', 'Two decades dedicated to X-ray services.'],
  [Home, 'Doorstep Service', 'Imaging support coordinated at your home or bedside.'],
  [ScanLine, 'Mobile Imaging', 'Portable equipment brought to the agreed location.'],
  [CalendarClock, 'Patient Convenience', 'Appointments coordinated around you, with clear communication.'],
  [Building2, 'Hospital Coordination', 'Mobile imaging support for clinics, hospitals and nursing homes.'],
  [ShieldCheck, 'Professional Support', 'A considered, patient-centred approach from enquiry onwards.'],
];

export default function WhySection() {
  return (
    <section className="section why" id="why-us" aria-labelledby="why-title">
      <div className="page-width">
        <div className="section-head">
          <div>
            <Reveal><Eyebrow index="06">Why choose Erode X-Ray</Eyebrow></Reveal>
            <Reveal as="h2" id="why-title" className="display-lg" delay={0.05}>
              Professional support, <em>people at the centre.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="section-note" delay={0.1}>
            Based in Erode, Tamil Nadu — a local team that understands the value of convenient care.
          </Reveal>
        </div>

        <Stagger as="ul" className="why-grid" stagger={0.07}>
          {reasons.map(([Icon, title, text], index) => (
            <StaggerItem as="li" className="why-cell" key={title}>
              <span className="why-index">0{index + 1}</span>
              <span className="why-icon"><Icon size={24} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
