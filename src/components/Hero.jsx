import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Home, MessageCircle, ScanLine, Stethoscope } from 'lucide-react';
import { images } from '../data/site';
import { whatsappUrl } from '../utils/whatsapp';
import Button from './ui/Button';

const ease = [0.22, 1, 0.36, 1];

function ExperienceBadge() {
  return (
    <div className="exp-badge" role="img" aria-label="20 years of experience">
      <svg viewBox="0 0 160 160" className="exp-badge-ring" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
        </defs>
        <text>
          <textPath href="#badge-circle">20 YEARS OF EXPERIENCE · HOME · BEDSIDE · MOBILE ·</textPath>
        </text>
      </svg>
      <div className="exp-badge-core"><b>20</b><span>YRS</span></div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const frameY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  const float = (delay, amount = 10) =>
    reduceMotion ? {} : { animate: { y: [0, -amount, 0] }, transition: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay } };

  return (
    <section className="hero" id="home" ref={ref}>
      <motion.div className="hero-bg" style={{ y: reduceMotion ? 0 : bgY }} aria-hidden="true">
        <img src={images.xrayRoom} alt="" fetchPriority="high" decoding="async" />
      </motion.div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-grid-lines" aria-hidden="true"><span /><span /><span /><span /></div>

      <div className="hero-inner page-width">
        <div className="hero-copy">
          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.15 }}
          >
            <span className="hero-kicker">
              <i aria-hidden="true" /> Home &amp; mobile X-ray service in Erode
            </span>
            <span className="hero-title">
              20 Years of Experience. <em>Imaging Comes to You.</em>
            </span>
          </motion.h1>
          <motion.p
            className="hero-lede"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.35 }}
          >
            Professional mobile X-ray services delivered to your home, hospital or bedside in Erode.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.5 }}
          >
            <Button href="#appointment" variant="cyan">BOOK HOME X-RAY</Button>
            <Button href="#services" variant="glass">EXPLORE SERVICES</Button>
            <a className="hero-wa" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp us
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          style={{ y: reduceMotion ? 0 : frameY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.3 }}
        >
          <div className="hero-frame">
            <img src={images.mobileXrayUnit} alt="Portable digital X-ray unit used for mobile and bedside imaging" fetchPriority="high" decoding="async" />
            <span className="frame-corner tl" /><span className="frame-corner tr" /><span className="frame-corner bl" /><span className="frame-corner br" />
            <span className="scan-line" aria-hidden="true" />
            <div className="frame-caption"><ScanLine size={15} aria-hidden="true" /> MOBILE UNIT · 01</div>
          </div>

          <motion.div className="glass-panel panel-a" {...float(0)}>
            <span className="panel-icon"><Home size={18} aria-hidden="true" /></span>
            <div><b>Home doorstep imaging</b><small>Subject to availability</small></div>
          </motion.div>
          <motion.div className="glass-panel panel-b" {...float(1.2, 12)}>
            <span className="panel-icon"><Stethoscope size={18} aria-hidden="true" /></span>
            <div><b>Patient-focused service</b><small>Coordinated around you</small></div>
          </motion.div>
          <motion.div className="badge-wrap" {...float(0.6, 8)}>
            <ExperienceBadge />
          </motion.div>
        </motion.div>
      </div>

      <a className="hero-scroll" href="#about" aria-label="Scroll to the about section">
        <ArrowDownRight size={16} aria-hidden="true" /> Scroll
      </a>
    </section>
  );
}

export function Marquee() {
  const items = ['Home X-ray', 'Mobile X-ray', 'Bedside imaging', 'Portable radiography', 'Digital X-ray', 'Erode, Tamil Nadu'];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`}>{item}<i /></span>
        ))}
      </div>
    </div>
  );
}
