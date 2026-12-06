import { motion } from 'framer-motion';
import { ArrowUpRight, BedDouble, Building2, Home, ScanLine, Smartphone, Bone } from 'lucide-react';
import { services } from '../data/site';
import { Eyebrow } from './ui/Brand';
import { Reveal, Stagger, StaggerItem } from './ui/Reveal';

const icons = { home: Home, portable: Smartphone, bedside: BedDouble, digital: ScanLine, chest: Bone, hospital: Building2 };

function ServiceTile({ service, onEnquire }) {
  const Icon = icons[service.id];
  return (
    <StaggerItem as="article" className={`tile tile-${service.layout}`}>
      <motion.img
        src={service.image}
        alt={service.alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: service.position }}
        whileHover={{ scale: 1.06 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="tile-shade" aria-hidden="true" />
      <span className="tile-number">{service.number}</span>
      <span className="tile-icon"><Icon size={20} aria-hidden="true" /></span>
      <div className="tile-body">
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <a
          href="#appointment"
          className="tile-link"
          onClick={() => onEnquire(service.title)}
          aria-label={`Enquire about ${service.title}`}
        >
          Enquire now <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </StaggerItem>
  );
}

export default function ServicesBento({ onEnquire }) {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="page-width">
        <div className="section-head">
          <div>
            <Reveal><Eyebrow index="02">Our specialised X-ray services</Eyebrow></Reveal>
            <Reveal as="h2" id="services-title" className="display-lg" delay={0.05}>
              Imaging support, <em>where you need it.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="section-note" delay={0.1}>
            Mobile and digital X-ray services in Erode. Every enquiry is coordinated based on clinical suitability and service availability.
          </Reveal>
        </div>

        <Stagger className="bento" stagger={0.08}>
          {services.map((service) => (
            <ServiceTile key={service.id} service={service} onEnquire={onEnquire} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
