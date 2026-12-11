
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
  CalendarDays,
  Clock3,
  ArrowUpRight,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';

import {
  business,
  images,
  serviceTitles,
  timeSlots,
} from '../data/site';

import {
  buildAppointmentMessage,
  todayISO,
  validateAppointment,
  whatsappUrl,
} from '../utils/whatsapp';

import { Eyebrow } from './ui/Brand';
import { SubmitButton } from './ui/Button';
import { Field, useFocusFirstError } from './ui/Field';
import { Reveal } from './ui/Reveal';

// Available service locations
const serviceTypes = [
  'Home Visit',
  'Clinic',
  'OT',
  'ICU / Bedside',
  'Factory',
  'Pet Clinic',
  'Hospital',
];

// Initial form values
const emptyValues = {
  patientName: '',
  mobile: '',
  service: '',
  serviceType: '',
  address: '',
  date: '',
  time: '',
  requirements: '',
};

export default function AppointmentSection({ presetService }) {
  const formRef = useRef(null);

  // Prevent duplicate submissions
  const submittedRef = useRef(false);

  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [attempt, setAttempt] = useState(0);
  const [whatsappLink, setWhatsappLink] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Automatically focus the first invalid field
  useFocusFirstError(errors, formRef, attempt);

  // Apply preset service
  useEffect(() => {
    if (presetService?.title) {
      setValues((current) => ({
        ...current,
        service: presetService.title,
      }));

      setErrors((current) => ({
        ...current,
        service: undefined,
      }));
    }
  }, [presetService]);

  // Handle input changes
  const update = (event) => {
    const { name, value } = event.target;

    // Allow a new enquiry after editing
    submittedRef.current = false;

    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: undefined,
    }));

    setWhatsappLink('');
    setSubmitted(false);
  };

  // Reset the complete form
  const resetForm = () => {
    submittedRef.current = false;

    setValues({
      ...emptyValues,
      service: presetService?.title || '',
    });

    setErrors({});
    setAttempt(0);
    setWhatsappLink('');
    setSubmitted(false);
  };

  // Appointment submission
  const submit = (event) => {
    event.preventDefault();

    // Stop duplicate submissions
    if (submittedRef.current) {
      return;
    }

    // Validate all fields
    const validationErrors = validateAppointment(values);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setAttempt((current) => current + 1);
      setWhatsappLink('');
      setSubmitted(false);
      return;
    }

    // Prepare WhatsApp message
    const message = buildAppointmentMessage(values);
    const url = whatsappUrl(message);

    // Lock the submission
    submittedRef.current = true;

    setWhatsappLink(url);
    setSubmitted(true);

    // Open WhatsApp directly from the user action
    // Manual fallback link is always displayed below
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      className="appointment"
      id="appointment"
      aria-labelledby="appointment-title"
    >
      {/* Background */}
      <div className="appointment-bg" aria-hidden="true">
        <img
          src={images.clinicalRoom}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="appointment-glow" aria-hidden="true" />

      <div className="page-width appointment-grid">

        {/* LEFT CONTENT */}

        <div className="appointment-copy">
          <Reveal>
            <Eyebrow index="12" tone="light">
              Appointment enquiry
            </Eyebrow>
          </Reveal>

          <Reveal
            as="h2"
            id="appointment-title"
            className="display-xl"
            delay={0.05}
          >
            Your care journey starts with one <em>simple step.</em>
          </Reveal>

          <Reveal as="p" className="lede" delay={0.1}>
            Need an X-ray at home, in a hospital or at your healthcare
            facility? Share your requirements with our team. We will
            check availability and contact you to coordinate the service.
          </Reveal>

          {/* Contact options */}

          <Reveal className="quick-contacts" delay={0.15}>
            <a href={business.phoneHref}>
              <Phone size={18} aria-hidden="true" />

              <span>
                <small>Call our team</small>
                {business.phoneDisplay}
              </span>

              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <a
              href={whatsappUrl(
                'Hello Erode X-Ray, I would like to enquire about your X-ray services.'
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />

              <span>
                <small>WhatsApp enquiry</small>
                Chat with our team
              </span>

              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>

          {/* Privacy information */}

          <div className="privacy-note">
            <ShieldCheck size={18} aria-hidden="true" />

            <span>
              Your enquiry is shared through WhatsApp. Please do not
              include sensitive medical records or unnecessary personal
              health information.
            </span>
          </div>
        </div>

        {/* APPOINTMENT FORM */}

        <Reveal
          as="form"
          className="glass-form"
          onSubmit={submit}
          noValidate
          ref={formRef}
          delay={0.1}
          aria-label="Patient appointment enquiry form"
        >
          {/* Form header */}

          <div className="form-top">
            <div>
              <span className="form-kicker">
                <CalendarDays size={15} aria-hidden="true" />
                PATIENT ENQUIRY
              </span>

              <h3>Appointment details</h3>
            </div>

            <span className="form-required">
              * Required fields
            </span>
          </div>

          <p className="form-intro">
            Complete the details below so our team can understand your
            requirements.
          </p>

          {/* Patient details */}

          <div className="field-row">
            <Field
              label="Patient name *"
              name="patientName"
              value={values.patientName}
              onChange={update}
              error={errors.patientName}
              autoComplete="name"
              placeholder="Enter full name"
              required
              maxLength={80}
            />

            <Field
              label="Mobile number *"
              name="mobile"
              type="tel"
              inputMode="numeric"
              value={values.mobile}
              onChange={update}
              error={errors.mobile}
              autoComplete="tel"
              placeholder="10-digit mobile number"
              required
              maxLength={15}
            />
          </div>

          {/* Service details */}

          <div className="field-row">
            <Field
              label="X-Ray service *"
              name="service"
              as="select"
              options={serviceTitles}
              placeholder="Select X-Ray service"
              value={values.service}
              onChange={update}
              error={errors.service}
              required
            />

            <Field
              label="Service location *"
              name="serviceType"
              as="select"
              options={serviceTypes}
              placeholder="Choose service type"
              value={values.serviceType}
              onChange={update}
              error={errors.serviceType}
              required
            />
          </div>

          {/* Address */}

          <Field
            label="Service address *"
            name="address"
            as="textarea"
            rows={3}
            value={values.address}
            onChange={update}
            error={errors.address}
            autoComplete="street-address"
            placeholder="Street, area, city and PIN code"
            required
            maxLength={300}
          />

          {/* Appointment schedule */}

          <div className="field-row">
            <Field
              label="Preferred date *"
              name="date"
              type="date"
              min={todayISO()}
              value={values.date}
              onChange={update}
              error={errors.date}
              required
            />

            <Field
              label="Preferred time *"
              name="time"
              as="select"
              options={timeSlots}
              placeholder="Choose preferred time"
              value={values.time}
              onChange={update}
              error={errors.time}
              required
            />
          </div>

          {/* Additional requirements */}

          <Field
            label="Additional requirements"
            name="requirements"
            as="textarea"
            rows={2}
            value={values.requirements}
            onChange={update}
            placeholder="Optional — share service coordination details"
            maxLength={500}
            hint="Please do not share medical reports or sensitive health information here."
          />

          {/* Availability note */}

          <div className="appointment-submit-note">
            <Clock3 size={16} aria-hidden="true" />

            <span>
              Our team will check availability before confirming your
              appointment.
            </span>
          </div>

          {/* Submit button */}

          {!submitted ? (
            <SubmitButton
              variant="cyan"
              icon={
                <MessageCircle size={18} aria-hidden="true" />
              }
              className="btn-block"
            >
              Send Appointment Enquiry
            </SubmitButton>
          ) : (
            <button
              type="button"
              className="btn btn-cyan btn-block"
              disabled
            >
              <CheckCircle2 size={18} aria-hidden="true" />
              Enquiry Prepared
            </button>
          )}

          <p className="form-disclaimer">
            Submitting this form opens WhatsApp with your enquiry
            details. You must send the message to contact our team.
            This is not an automatic booking.
          </p>

          {/* Success message and fallback */}

          <AnimatePresence>
            {submitted && whatsappLink && (
              <motion.div
                className="form-status"
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <CheckCircle2 size={21} aria-hidden="true" />

                <div>
                  <strong>Enquiry message is ready!</strong>

                  <p>
                    Please send the message in WhatsApp.
                    Your appointment is not confirmed until our team
                    contacts you.
                  </p>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    Open WhatsApp manually
                  </a>

                  <button
                    type="button"
                    className="new-enquiry-button"
                    onClick={resetForm}
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                    Start a new enquiry
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </Reveal>
      </div>
    </section>
  );
}
