import { BedDouble, CalendarCheck, Home, MessageCircle, Smartphone } from 'lucide-react';
import { images } from '../data/site';
import { whatsappUrl } from '../utils/whatsapp';
import { Eyebrow } from './ui/Brand';
import Button from './ui/Button';
import { Reveal, Stagger, StaggerItem } from './ui/Reveal';
import ParallaxImage from './ui/ParallaxImage';

const highlights = [
  [Home, 'Home visit convenience', 'Imaging at home, subject to availability and suitability.'],
  [BedDouble, 'Bedside imaging', 'Support for patients who find travelling difficult.'],
  [Smartphone, 'Mobile X-ray support', 'Portable equipment brought to the agreed location.'],
  [CalendarCheck, 'Appointment coordination', 'Our team checks availability and confirms with you.'],
];

export default function DoorstepSection() {
  return (
    <section className="doorstep" aria-labelledby="doorstep-title">
      <div className="doorstep-media">
        <ParallaxImage
          src={images.mobileXrayUnit}
          alt="Mobile X-ray unit ready for home and bedside imaging"
          position="50% 35%"
          strength={7}
        />
        <span className="frame-corner tl" /><span className="frame-corner tr" /><span className="frame-corner bl" /><span className="frame-corner br" />
        <div className="doorstep-chip"><span className="pulse-dot" aria-hidden="true" /> Mobile imaging · Erode</div>
      </div>

      <div className="doorstep-copy">
        <Reveal><Eyebrow index="04">Featured · Home X-ray</Eyebrow></Reveal>
        <Reveal as="h2" id="doorstep-title" className="display-xl" delay={0.05}>
          Healthcare imaging, <em>without the journey.</em>
        </Reveal>
        <Reveal as="p" className="lede" delay={0.1}>
          Enjoy the convenience of mobile X-ray services at your home or bedside. Erode X-Ray coordinates imaging services for patients who may find travelling difficult.
        </Reveal>

        <Stagger as="ul" className="highlight-grid" stagger={0.08}>
          {highlights.map(([Icon, title, text]) => (
            <StaggerItem as="li" key={title}>
              <span className="highlight-icon"><Icon size={20} aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="doorstep-actions" delay={0.1}>
          <Button
            href={whatsappUrl('Hello Erode X-Ray, I would like to request a home X-ray. Please share the next steps.')}
            variant="whatsapp"
            icon={<MessageCircle size={18} aria-hidden="true" />}
          >
            Request on WhatsApp
          </Button>
          <Button
            href={`/appointment?service=${encodeURIComponent('Home Doorstep X-Ray')}`}
            variant="outline"
          >
            Book home X-ray
          </Button>
        </Reveal>
        <p className="fine-print">Subject to clinical suitability, service availability and appointment confirmation.</p>
      </div>
    </section>
  );
}
