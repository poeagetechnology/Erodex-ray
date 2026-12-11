
import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Building2,
  Users,
  ClipboardCheck,
} from 'lucide-react';

import {
  buildPartnershipMessage,
  validatePartnership,
  whatsappUrl,
} from '../utils/whatsapp';

import { Eyebrow } from './ui/Brand';
import { SubmitButton } from './ui/Button';
import { Field, useFocusFirstError } from './ui/Field';
import { Reveal } from './ui/Reveal';

const organisationTypes = [
  'Hospital',
  'Clinic',
  'Nursing home',
  'Diagnostic centre',
  'Medical centre',
  'Factory / Industrial facility',
  'Corporate / Company',
  'Other healthcare facility',
];

const serviceInterests = [
  'Portable X-Ray service',
  'Bedside X-Ray service',
  'Home visit X-Ray service',
  'Hospital imaging support',
  'Corporate employee X-Ray screening',
  'Regular / Contract-based X-Ray support',
  'Multiple services',
  'Other requirement',
];

const monthlyVolumes = [
  '1–10 cases',
  '11–30 cases',
  '31–50 cases',
  '51–100 cases',
  'More than 100 cases',
  'Not sure yet',
];

const emptyValues = {
  facilityName: '',
  contactName: '',
  contactMobile: '',
  facilityType: '',
  serviceInterest: '',
  monthlyVolume: '',
  location: '',
  message: '',
};

export default function PartnershipSection() {
  const formRef = useRef(null);
  const submittedRef = useRef(false);

  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [attempt, setAttempt] = useState(0);
  const [link, setLink] = useState('');

  useFocusFirstError(errors, formRef, attempt);

  const update = (event) => {
    const { name, value } = event.target;

    submittedRef.current = false;

    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    setLink('');

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: undefined,
      }));
    }
  };

  const resetForm = () => {
    submittedRef.current = false;
    setValues(emptyValues);
    setErrors({});
    setLink('');
    setAttempt(0);
  };

  const submit = (event) => {
    event.preventDefault();

    if (submittedRef.current) return;

    const found = validatePartnership(values);

    setErrors(found);

    if (Object.keys(found).length > 0) {
      setAttempt((count) => count + 1);
      return;
    }

    submittedRef.current = true;

    const message = buildPartnershipMessage(values);
    const whatsappLink = whatsappUrl(message);

    setLink(whatsappLink);

    window.open(
      whatsappLink,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      className="partner"
      id="partners"
      aria-labelledby="partner-title"
    >
      <div className="partner-glow" aria-hidden="true" />

      <div className="page-width partner-grid">

        {/* LEFT CONTENT */}
        <div className="partner-copy">

          <Reveal>
            <Eyebrow index="09" tone="light">
              For healthcare & corporate organisations
            </Eyebrow>
          </Reveal>

          <Reveal
            as="h2"
            id="partner-title"
            className="display-xl"
            delay={0.05}
          >
            Reliable mobile imaging support for{' '}
            <em>your organisation.</em>
          </Reveal>

          <Reveal
            as="p"
            className="lede"
            delay={0.1}
          >
            Looking for dependable mobile X-Ray support for your
            hospital, clinic, diagnostic centre or organisation?
            Connect with Erode X-Ray to discuss your requirements.
          </Reveal>

          <Reveal
            as="ul"
            className="partner-tags"
            delay={0.15}
          >
            {[
              'Hospitals',
              'Clinics',
              'Nursing homes',
              'Diagnostic centres',
              'Factories',
              'Corporate organisations',
            ].map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </Reveal>

          <Reveal delay={0.2}>
            <div className="partner-benefits">

              <div className="partner-benefit">
                <span className="partner-benefit-icon">
                  <Building2 size={20} aria-hidden="true" />
                </span>

                <div>
                  <strong>Institutional enquiries</strong>
                  <p>
                    Discuss imaging support for your facility.
                  </p>
                </div>
              </div>

              <div className="partner-benefit">
                <span className="partner-benefit-icon">
                  <Users size={20} aria-hidden="true" />
                </span>

                <div>
                  <strong>Corporate requirements</strong>
                  <p>
                    Share your organisation's screening needs.
                  </p>
                </div>
              </div>

              <div className="partner-benefit">
                <span className="partner-benefit-icon">
                  <ClipboardCheck size={20} aria-hidden="true" />
                </span>

                <div>
                  <strong>Service coordination</strong>
                  <p>
                    Discuss regular or requirement-based support.
                  </p>
                </div>
              </div>

            </div>
          </Reveal>
        </div>

        {/* RIGHT ENQUIRY FORM */}
        <Reveal
          as="form"
          className="partner-form"
          onSubmit={submit}
          noValidate
          ref={formRef}
          delay={0.1}
          aria-label="Institutional and corporate partnership enquiry"
        >

          <h3>Business Partnership Enquiry</h3>

          <p className="form-sub">
            Tell us about your organisation and imaging requirements.
            Our team can continue the discussion through WhatsApp.
          </p>

          <Field
            label="Organisation / Facility name"
            name="facilityName"
            value={values.facilityName}
            onChange={update}
            error={errors.facilityName}
            autoComplete="organization"
            placeholder="Enter organisation name"
            maxLength={120}
          />

          <div className="field-row">

            <Field
              label="Contact person"
              name="contactName"
              value={values.contactName}
              onChange={update}
              error={errors.contactName}
              autoComplete="name"
              placeholder="Full name"
              maxLength={80}
            />

            <Field
              label="Mobile number"
              name="contactMobile"
              type="tel"
              inputMode="tel"
              value={values.contactMobile}
              onChange={update}
              error={errors.contactMobile}
              autoComplete="tel"
              placeholder="10-digit mobile"
              maxLength={15}
            />

          </div>

          <Field
            label="Organisation type"
            name="facilityType"
            as="select"
            options={organisationTypes}
            placeholder="Select organisation type"
            value={values.facilityType}
            onChange={update}
            error={errors.facilityType}
          />

          <Field
            label="Required service"
            name="serviceInterest"
            as="select"
            options={serviceInterests}
            placeholder="Select your requirement"
            value={values.serviceInterest}
            onChange={update}
            error={errors.serviceInterest}
          />

          <Field
            label="Estimated monthly X-Ray requirement (optional)"
            name="monthlyVolume"
            as="select"
            options={monthlyVolumes}
            placeholder="Select estimated volume"
            value={values.monthlyVolume}
            onChange={update}
          />

          <Field
            label="Organisation location"
            name="location"
            value={values.location}
            onChange={update}
            error={errors.location}
            autoComplete="address-level2"
            placeholder="City / Area / District"
            maxLength={120}
          />

          <Field
            label="Additional requirements (optional)"
            name="message"
            as="textarea"
            rows={3}
            value={values.message}
            onChange={update}
            error={errors.message}
            placeholder="Tell us about your requirements, expected schedule or contract needs."
            maxLength={1000}
          />

          <SubmitButton
            variant="cyan"
            icon={
              <MessageCircle
                size={18}
                aria-hidden="true"
              />
            }
            className="btn-block"
          >
            Send Business Enquiry
          </SubmitButton>

          <p className="appointment-submit-note">
            Your enquiry will be prepared in WhatsApp.
            Please review the details and press Send to contact us.
          </p>

          <AnimatePresence>
            {link && (
              <motion.div
                className="form-status"
                role="status"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <CheckCircle2
                  size={18}
                  aria-hidden="true"
                />

                <span>
                  Your business enquiry is ready.{' '}
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open WhatsApp to send it
                  </a>.
                </span>

                <button
                  type="button"
                  className="partner-reset"
                  onClick={resetForm}
                  aria-label="Start a new partnership enquiry"
                  title="Start a new enquiry"
                >
                  <RotateCcw size={17} aria-hidden="true" />
                  New enquiry
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </Reveal>
      </div>
    </section>
  );
}
