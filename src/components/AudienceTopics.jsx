import { ArrowUpRight } from 'lucide-react';
import { audience, images } from '../data/site';
import { erodeServiceTopics } from '../data/faqs';
import { Eyebrow } from './ui/Brand';
import { Reveal, Stagger, StaggerItem } from './ui/Reveal';
import ParallaxImage from './ui/ParallaxImage';

export function ErodeTopics() {
  return (
    <section className="section topics" aria-labelledby="topics-title">
      <div className="page-width">
        <div className="section-head">
          <div>
            <Reveal><Eyebrow index="07">X-ray services in Erode</Eyebrow></Reveal>
            <Reveal as="h2" id="topics-title" className="display-lg" delay={0.05}>
              Mobile X-ray services in Erode, <em>made convenient.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="section-note" delay={0.1}>
            Erode X-Ray helps patients, families and healthcare facilities in Erode access home, bedside and mobile imaging support.
          </Reveal>
        </div>
        <Stagger as="ul" className="topic-list" stagger={0.06}>
          {erodeServiceTopics.map(([title, text], index) => (
            <StaggerItem as="li" key={title}>
              <a href="#appointment">
                <span className="topic-index">0{index + 1}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
                <ArrowUpRight size={22} aria-hidden="true" />
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function AudienceSection() {
  return (
    <section className="audience" aria-labelledby="audience-title">
      <div className="audience-media">
        <ParallaxImage src={images.healthcareTeam} alt="A circle of healthcare professionals" strength={8} />
        <div className="audience-media-shade" aria-hidden="true" />
      </div>
      <div className="audience-copy">
        <Reveal><Eyebrow index="08" tone="light">Who we serve</Eyebrow></Reveal>
        <Reveal as="h2" id="audience-title" className="display-lg" delay={0.05}>
          Care that meets people <em>where they are.</em>
        </Reveal>
        <Reveal as="p" className="lede" delay={0.1}>
          We coordinate mobile imaging enquiries for individuals and healthcare facilities.
        </Reveal>
        <Stagger as="ul" className="audience-list" stagger={0.05}>
          {audience.map((item, index) => (
            <StaggerItem as="li" key={item}><span>0{index + 1}</span>{item}</StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
