import { business } from '../data/site';

export function whatsappUrl(message = 'Hello Erode X-Ray, I would like to enquire about your services.') {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function normalisePhone(value = '') {
  let digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

export function isValidIndianMobile(value) {
  return /^[6-9]\d{9}$/.test(normalisePhone(value));
}

export function todayISO() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export function validateAppointment(values) {
  const errors = {};
  if (!values.patientName.trim()) errors.patientName = 'Please enter the patient’s name.';
  if (!isValidIndianMobile(values.mobile)) errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  if (!values.service) errors.service = 'Please choose the X-ray service you need.';
  if (!values.serviceType) errors.serviceType = 'Please choose where imaging is needed.';
  if (values.address.trim().length < 8) errors.address = 'Please enter the complete address with area and city.';
  if (!values.date) errors.date = 'Please choose a preferred date.';
  else if (values.date < todayISO()) errors.date = 'Please choose today or a future date.';
  if (!values.time) errors.time = 'Please choose a preferred time.';
  return errors;
}

export function validatePartnership(values) {
  const errors = {};
  if (!values.facilityName.trim()) errors.facilityName = 'Please enter your facility name.';
  if (!values.contactName.trim()) errors.contactName = 'Please enter a contact person.';
  if (!isValidIndianMobile(values.contactMobile)) errors.contactMobile = 'Enter a valid 10-digit Indian mobile number.';
  if (!values.facilityType) errors.facilityType = 'Please select a facility type.';
  return errors;
}

export function buildAppointmentMessage(values) {
  return [
    'Hello Erode X-Ray, I would like to enquire about an X-ray appointment.',
    '',
    `Name: ${values.patientName.trim()}`,
    `Phone: ${normalisePhone(values.mobile)}`,
    `X-ray service: ${values.service}`,
    `Service type: ${values.serviceType}`,
    `Location: ${values.address.trim()}`,
    `Preferred date: ${values.date}`,
    `Preferred time: ${values.time}`,
    `Additional requirements: ${values.requirements.trim() || 'None'}`,
    '',
    'I understand this is an enquiry and the appointment is subject to confirmation by your team.',
  ].join('\n');
}

export function buildPartnershipMessage(values) {
  return [
    'Hello Erode X-Ray, I would like to discuss mobile imaging support for our healthcare facility.',
    '',
    `Facility: ${values.facilityName.trim()}`,
    `Facility type: ${values.facilityType}`,
    `Contact person: ${values.contactName.trim()}`,
    `Phone: ${normalisePhone(values.contactMobile)}`,
    `Message: ${values.message.trim() || 'Please contact me to discuss.'}`,
  ].join('\n');
}
