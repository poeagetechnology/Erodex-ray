import { motion } from 'framer-motion';
import { processSteps } from '../data/site';
import { Eyebrow } from './ui/Brand';
import { Reveal } from './ui/Reveal';

export default function ProcessSection() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="page-width">
        <div className="section-head">
          <div>
            <Reveal><Eyebrow index="05">How it works</Eyebrow></Reveal>
            <Reveal as="h2" id="process-title" className="display-lg" delay={0.05}>
              A simple process. <em>Thoughtfully coordinated.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="section-note" delay={0.1}>
            From your first message to the agreed appointment, we help make every step clear.
          </Reveal>
        </div>

        <ol className="timeline">
          <motion.span
            className="timeline-line"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-20% 0px' }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          />
          {processSteps.map(([number, title, text], index) => (
            <motion.li
              key={number}
              className="stage"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 + index * 0.18 }}
            >
              <span className="stage-dot"><b>{number}</b></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
