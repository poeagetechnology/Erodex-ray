import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { business, images, serviceTitles, timeSlots } from '../data/site';
import { buildAppointmentMessage, todayISO, validateAppointment, whatsappUrl } from '../utils/whatsapp';
import { Eyebrow } from './ui/Brand';
import { SubmitButton } from './ui/Button';
import { Field, useFocusFirstError } from './ui/Field';
import { Reveal } from './ui/Reveal';

const serviceTypes = ['Home', 'Hospital', 'Bedside'];
const empty = { patientName: '', mobile: '', service: '', serviceType: '', address: '', date: '', time: '', requirements: '' };

export default function AppointmentSection({ presetService }) {
  const formRef = useRef(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [attempt, setAttempt] = useState(0);
  const [link, setLink] = useState('');
  useFocusFirstError(errors, formRef, attempt);

  useEffect(() => {
    if (presetService?.title) {
      setValues((current) => ({ ...current, service: presetService.title }));
      setErrors((current) => ({ ...current, service: undefined }));
    }
  }, [presetService]);

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const found = validateAppointment(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setAttempt((count) => count + 1);
      setLink('');
      return;
    }
    const url = whatsappUrl(buildAppointmentMessage(values));
    setLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="appointment" id="appointment" aria-labelledby="appointment-title">
      <div className="appointment-bg" aria-hidden="true">
        <img src={images.clinicalRoom} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="appointment-glow" aria-hidden="true" />

      <div className="page-width appointment-grid">
        <div className="appointment-copy">
          <Reveal><Eyebrow index="12" tone="light">Appointment enquiry</Eyebrow></Reveal>
          <Reveal as="h2" id="appointment-title" className="display-xl" delay={0.05}>
            Let’s make your next step <em>easier.</em>
          </Reveal>
          <Reveal as="p" className="lede" delay={0.1}>
            Tell us what you need. We’ll check service availability and get back to you to coordinate an appointment.
          </Reveal>
          <Reveal className="quick-contacts" delay={0.15}>
            <a href={business.phoneHref}><Phone size={18} aria-hidden="true" /><span><small>Call us</small>{business.phoneDisplay}</span></a>
            <a href={whatsappUrl('Hello Erode X-Ray, I would like to enquire about a home X-ray appointment.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /><span><small>WhatsApp us</small>Chat with our team</span></a>
          </Reveal>
          <p className="privacy-note"><ShieldCheck size={17} aria-hidden="true" /> Share only the details needed to coordinate your appointment. Please avoid sending sensitive medical records.</p>
        </div>

        <Reveal as="form" className="glass-form" onSubmit={submit} noValidate ref={formRef} delay={0.1} aria-label="Appointment enquiry form">
          <div className="form-top">
            <h3>Appointment details</h3>
            <span>All fields required except additional requirements</span>
          </div>
          <div className="field-row">
            <Field label="Name" name="patientName" value={values.patientName} onChange={update} error={errors.patientName} autoComplete="name" placeholder="Patient’s full name" />
            <Field label="Phone" name="mobile" type="tel" inputMode="tel" value={values.mobile} onChange={update} error={errors.mobile} autoComplete="tel" placeholder="10-digit mobile number" />
          </div>
          <div className="field-row">
            <Field label="X-Ray service" name="service" as="select" options={serviceTitles} placeholder="Select a service" value={values.service} onChange={update} error={errors.service} />
            <Field label="Service type" name="serviceType" as="select" options={serviceTypes} placeholder="Home / Hospital / Bedside" value={values.serviceType} onChange={update} error={errors.serviceType} />
          </div>
          <Field label="Location" name="address" as="textarea" rows={2} value={values.address} onChange={update} error={errors.address} autoComplete="street-address" placeholder="Complete address — street, area, city and PIN code" />
          <div className="field-row">
            <Field label="Preferred date" name="date" type="date" min={todayISO()} value={values.date} onChange={update} error={errors.date} />
            <Field label="Preferred time" name="time" as="select" options={timeSlots} placeholder="Select a time" value={values.time} onChange={update} error={errors.time} />
          </div>
          <Field label="Additional requirements" name="requirements" as="textarea" rows={2} value={values.requirements} onChange={update} placeholder="Optional — please avoid sharing sensitive medical details" />
          <SubmitButton variant="cyan" icon={<MessageCircle size={18} aria-hidden="true" />} className="btn-block">Request Home X-Ray</SubmitButton>
          <p className="form-disclaimer">This is an enquiry, not a booking. Your appointment is subject to confirmation by our team.</p>
          <AnimatePresence>
            {link && (
              <motion.p className="form-status" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Your enquiry is ready in WhatsApp. Send the message to submit your request — your appointment is pending confirmation. <a href={link} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>.</span>
              </motion.p>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
