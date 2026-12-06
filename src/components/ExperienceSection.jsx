import { useEffect, useRef } from 'react';
import { animate, useInView, useMotionValue, useReducedMotion, useTransform, motion } from 'framer-motion';
import { Home, Layers, ScanLine, BedDouble, ArrowUpRight, Target, Eye } from 'lucide-react';
import { images } from '../data/site';
import { Eyebrow } from './ui/Brand';
import { Reveal, Stagger, StaggerItem } from './ui/Reveal';
import ParallaxImage from './ui/ParallaxImage';

function Counter({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const reduceMotion = useReducedMotion();
  const value = useMotionValue(to);
  const rounded = useTransform(value, (latest) => Math.round(latest));

  useEffect(() => {
    if (!inView || reduceMotion) return undefined;
    value.set(0);
    const controls = animate(value, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, reduceMotion, to, value]);

  return (
    <span ref={ref} className="counter">
      <motion.span aria-hidden="true">{rounded}</motion.span>
      <span aria-hidden="true" className="counter-plus">+</span>
      <span className="sr-only">{to}+</span>
    </span>
  );
}

const pillars = [
  ['01', '20 Years of Experience', Layers],
  ['02', 'Home Doorstep X-Ray', Home],
  ['03', 'Mobile Imaging Services', ScanLine],
  ['04', 'Bedside Imaging Support', BedDouble],
];

export default function ExperienceSection() {
  return (
    <section className="section experience" id="about" aria-labelledby="about-title">
      <div className="page-width experience-grid">
        <div className="experience-media">
          <ParallaxImage
            src={images.clinicianContact}
            alt="Clinician holding a phone, ready to coordinate an appointment"
            className="media-frame"
          />
          <div className="media-tag"><span>ERODE X-RAY</span> Patient-focused imaging</div>
        </div>

        <div className="experience-copy">
          <Reveal><Eyebrow index="01">About Erode X-Ray</Eyebrow></Reveal>
          <Reveal className="experience-figure" delay={0.05}>
            <Counter to={20} />
            <span className="experience-figure-label">YEARS OF<br />EXPERIENCE</span>
          </Reveal>
          <Reveal as="h2" id="about-title" className="display-lg" delay={0.1}>
            Two decades of experience in <em>diagnostic imaging.</em>
          </Reveal>
          <Reveal as="p" className="lede" delay={0.15}>
            Erode X-Ray is dedicated to making diagnostic imaging more accessible and convenient. With 20 years of experience in X-ray services, we focus on bringing mobile imaging support closer to patients through doorstep and bedside services.
          </Reveal>

          <Stagger className="mission-grid" stagger={0.12}>
            <StaggerItem className="mission">
              <span className="mission-icon"><Target size={18} aria-hidden="true" /></span>
              <h3>Our mission</h3>
              <p>To make diagnostic imaging more accessible through convenient and patient-focused mobile X-ray services.</p>
            </StaggerItem>
            <StaggerItem className="mission">
              <span className="mission-icon"><Eye size={18} aria-hidden="true" /></span>
              <h3>Our vision</h3>
              <p>To become a trusted mobile diagnostic imaging service provider across Erode and confirmed service areas.</p>
            </StaggerItem>
          </Stagger>
        </div>
      </div>

      <Stagger className="page-width pillars" as="ul" stagger={0.08}>
        {pillars.map(([number, label, Icon]) => (
          <StaggerItem as="li" className="pillar" key={label}>
            <span className="pillar-number">{number}</span>
            <Icon size={22} aria-hidden="true" />
            <p>{label}</p>
            <ArrowUpRight className="pillar-arrow" size={18} aria-hidden="true" />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
