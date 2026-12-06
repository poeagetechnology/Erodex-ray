import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { buildPartnershipMessage, validatePartnership, whatsappUrl } from '../utils/whatsapp';
import { Eyebrow } from './ui/Brand';
import { SubmitButton } from './ui/Button';
import { Field, useFocusFirstError } from './ui/Field';
import { Reveal } from './ui/Reveal';

const facilityTypes = ['Hospital', 'Clinic', 'Nursing home', 'Medical centre', 'Other healthcare facility'];
const empty = { facilityName: '', contactName: '', contactMobile: '', facilityType: '', message: '' };

export default function PartnershipSection() {
  const formRef = useRef(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [attempt, setAttempt] = useState(0);
  const [link, setLink] = useState('');
  useFocusFirstError(errors, formRef, attempt);

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const found = validatePartnership(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setAttempt((count) => count + 1);
      return;
    }
    const url = whatsappUrl(buildPartnershipMessage(values));
    setLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="partner" id="partners" aria-labelledby="partner-title">
      <div className="partner-glow" aria-hidden="true" />
      <div className="page-width partner-grid">
        <div className="partner-copy">
          <Reveal><Eyebrow index="09" tone="light">For healthcare facilities</Eyebrow></Reveal>
          <Reveal as="h2" id="partner-title" className="display-xl" delay={0.05}>
            Reliable mobile imaging support for <em>healthcare facilities.</em>
          </Reveal>
          <Reveal as="p" className="lede" delay={0.1}>
            Connect with Erode X-Ray for mobile and bedside imaging service coordination for your healthcare facility.
          </Reveal>
          <Reveal as="ul" className="partner-tags" delay={0.15}>
            {['Hospitals', 'Clinics', 'Nursing homes', 'Medical centres', 'Healthcare facilities'].map((tag) => <li key={tag}>{tag}</li>)}
          </Reveal>
        </div>

        <Reveal as="form" className="partner-form" onSubmit={submit} noValidate ref={formRef} delay={0.1} aria-label="Partnership enquiry">
          <h3>Partner With Erode X-Ray</h3>
          <p className="form-sub">Share a few details and we’ll continue the conversation on WhatsApp.</p>
          <Field label="Facility name" name="facilityName" value={values.facilityName} onChange={update} error={errors.facilityName} autoComplete="organization" placeholder="Your organisation" />
          <div className="field-row">
            <Field label="Contact person" name="contactName" value={values.contactName} onChange={update} error={errors.contactName} autoComplete="name" placeholder="Full name" />
            <Field label="Mobile number" name="contactMobile" type="tel" inputMode="tel" value={values.contactMobile} onChange={update} error={errors.contactMobile} autoComplete="tel" placeholder="10-digit mobile" />
          </div>
          <Field label="Facility type" name="facilityType" as="select" options={facilityTypes} placeholder="Select facility type" value={values.facilityType} onChange={update} error={errors.facilityType} />
          <Field label="How can we help? (optional)" name="message" as="textarea" rows={3} value={values.message} onChange={update} placeholder="A brief note about your requirement" />
          <SubmitButton variant="cyan" icon={<MessageCircle size={18} aria-hidden="true" />} className="btn-block">Partner With Erode X-Ray</SubmitButton>
          <AnimatePresence>
            {link && (
              <motion.p className="form-status" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Your enquiry is ready. <a href={link} target="_blank" rel="noopener noreferrer">Open WhatsApp to send it</a>.</span>
              </motion.p>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
