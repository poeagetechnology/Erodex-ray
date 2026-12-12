
import { useEffect, useState } from 'react';
import { Reveal } from './ui/Reveal';
import { Eyebrow } from './ui/Brand';

import handWrist from '../assets/images/xray-gallery/hand-wrist.webp';
import knee from '../assets/images/xray-gallery/knee.webp';
import cervicalSpine from '../assets/images/xray-gallery/cervical-spine.webp';
import foot from '../assets/images/xray-gallery/foot.webp';
import ankle from '../assets/images/xray-gallery/ankle.webp';

const studies = [
  { title: 'Hand & Wrist', view: 'Lateral projection', image: handWrist, alt: 'Hand and wrist X-ray sample' },
  { title: 'Knee', view: 'Anteroposterior projection', image: knee, alt: 'Knee X-ray sample' },
  { title: 'Cervical Spine', view: 'Anteroposterior projection', image: cervicalSpine, alt: 'Cervical spine X-ray sample' },
  { title: 'Foot', view: 'Dorsoplantar projection', image: foot, alt: 'Foot X-ray sample' },
  { title: 'Ankle', view: 'Anteroposterior projection', image: ankle, alt: 'Ankle X-ray sample' },
];

export default function XrayGallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const isPreviewOpen = activeIndex !== null;

  const closePreview = () => setActiveIndex(null);

  const showPrevious = () => {
    setActiveIndex((current) =>
      (current - 1 + studies.length) % studies.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      (current + 1) % studies.length
    );
  };

  useEffect(() => {
    if (!isPreviewOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closePreview();
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPreviewOpen]);

  return (
    <section
      className="section xray-gallery"
      id="xray-samples"
      aria-labelledby="xray-gallery-title"
    >
      <div className="page-width">

        <div className="section-head">
          <div>
            <Reveal>
              <Eyebrow index="03">
                Radiography image samples
              </Eyebrow>
            </Reveal>

            <Reveal
              as="h2"
              id="xray-gallery-title"
              className="display-lg"
              delay={0.05}
            >
              A closer look at <em>X-ray imaging.</em>
            </Reveal>
          </div>

          <Reveal as="p" className="section-note" delay={0.1}>
            Reference radiographs showing examples of common imaging views.
            Actual examinations and views are selected by the referring clinician.
          </Reveal>
        </div>

        <div className="xray-gallery-grid">
          {studies.map((study, index) => (
            <article className="xray-gallery-card" key={study.title}>

              <button
                className="xray-gallery-image"
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Preview ${study.title} X-ray sample`}
                aria-haspopup="dialog"
              >
                <img
                  src={study.image}
                  alt={study.alt}
                  loading="lazy"
                  decoding="async"
                />

                <span className="xray-gallery-open">
                  View image
                </span>
              </button>

              <div className="xray-gallery-caption">
                <h3>{study.title}</h3>
                <p>{study.view}</p>
              </div>

            </article>
          ))}
        </div>

        <p className="xray-gallery-note">
          These are illustrative sample images, not patient reports or
          images taken by Erode X-Ray. They are provided for general
          viewing only and should not be used for self-diagnosis.
        </p>

      </div>

      {isPreviewOpen && (
        <div
          className="xray-preview-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closePreview();
            }
          }}
        >
          <div
            className="xray-preview-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${studies[activeIndex].title} X-ray preview`}
          >

            <button
              className="xray-preview-close"
              type="button"
              onClick={closePreview}
              aria-label="Close image preview"
            >
              &times;
            </button>

            <button
              className="xray-preview-nav xray-preview-previous"
              type="button"
              onClick={showPrevious}
              aria-label="Previous X-ray image"
            >
              &#8249;
            </button>

            <div className="xray-preview-content">

              <img
                src={studies[activeIndex].image}
                alt={studies[activeIndex].alt}
              />

              <div className="xray-preview-caption">
                <div>
                  <h3>{studies[activeIndex].title}</h3>
                  <p>{studies[activeIndex].view}</p>
                </div>

                <span>
                  {activeIndex + 1} / {studies.length}
                </span>
              </div>

            </div>

            <button
              className="xray-preview-nav xray-preview-next"
              type="button"
              onClick={showNext}
              aria-label="Next X-ray image"
            >
              &#8250;
            </button>

          </div>
        </div>
      )}

    </section>
  );
}
