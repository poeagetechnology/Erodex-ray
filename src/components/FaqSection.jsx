import { Plus } from 'lucide-react';
import { faqs } from '../data/faqs';
import { Eyebrow } from './ui/Brand';
import { Reveal, Stagger, StaggerItem } from './ui/Reveal';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function FaqSection() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="page-width faq-grid">
        <div className="faq-intro">
          <Reveal><Eyebrow index="11">Frequently asked questions</Eyebrow></Reveal>
          <Reveal as="h2" id="faq-title" className="display-lg" delay={0.05}>
            X-ray in Erode: <em>your questions answered.</em>
          </Reveal>
          <Reveal as="p" className="lede" delay={0.1}>
            Can’t find what you’re looking for? <a href="#contact">Contact our team</a>.
          </Reveal>
        </div>
        <Stagger className="faq-list" stagger={0.05}>
          {faqs.map(({ question, answer }) => (
            <StaggerItem as="details" key={question}>
              <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </section>
  );
}
