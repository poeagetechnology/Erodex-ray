
import { business } from '../data/site';

/* =========================================
   ERODE X-RAY
   APPOINTMENT & BUSINESS ENQUIRY UTILITIES
========================================= */

const safeString = (value) =>
  typeof value === 'string' ? value : '';

/* WHATSAPP URL */

export function whatsappUrl(
  message = 'Hello Erode X-Ray, I would like to enquire about your services.'
) {
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${business.whatsappNumber}?text=${encodedMessage}`;
}

/* PHONE UTILITIES */

export function normalisePhone(value = '') {
  let digits = safeString(value).replace(/\D/g, '');

  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  }

  if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  return digits;
}

export function isValidIndianMobile(value) {
  return /^[6-9]\d{9}$/.test(normalisePhone(value));
}

/* DATE UTILITIES */

export function todayISO() {
  const now = new Date();

  const localDate = new Date(
    now.getTime() - now.getTimezoneOffset() * 60000
  );

  return localDate.toISOString().slice(0, 10);
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);

  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

/* APPOINTMENT VALIDATION */

export function validateAppointment(values = {}) {
  const errors = {};

  const patientName = safeString(values.patientName).trim();
  const mobile = safeString(values.mobile);
  const service = safeString(values.service).trim();
  const serviceType = safeString(values.serviceType).trim();
  const address = safeString(values.address).trim();
  const date = safeString(values.date);
  const time = safeString(values.time);
  const requirements = safeString(values.requirements);

  if (!patientName) {
    errors.patientName = 'Please enter the patient name.';
  } else if (patientName.length < 2) {
    errors.patientName = 'Name must contain at least 2 characters.';
  } else if (patientName.length > 80) {
    errors.patientName = 'Name must not exceed 80 characters.';
  }

  if (!mobile.trim()) {
    errors.mobile = 'Please enter your mobile number.';
  } else if (!isValidIndianMobile(mobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!service) {
    errors.service = 'Please select an X-Ray service.';
  }

  if (!serviceType) {
    errors.serviceType = 'Please select a service location.';
  }

  if (!address) {
    errors.address = 'Please enter your service address.';
  } else if (address.length < 8) {
    errors.address = 'Please enter a more complete address.';
  } else if (address.length > 300) {
    errors.address = 'Address must not exceed 300 characters.';
  }

  if (!date) {
    errors.date = 'Please select your preferred date.';
  } else if (!isValidDate(date)) {
    errors.date = 'Please enter a valid calendar date.';
  } else if (date < todayISO()) {
    errors.date = 'Past dates are not allowed.';
  }

  if (!time) {
    errors.time = 'Please select your preferred time.';
  }

  if (requirements.length > 500) {
    errors.requirements =
      'Additional requirements must not exceed 500 characters.';
  }

  return errors;
}

/* PARTNERSHIP VALIDATION */

export function validatePartnership(values = {}) {
  const errors = {};

  const facilityName = safeString(values.facilityName).trim();
  const contactName = safeString(values.contactName).trim();
  const contactMobile = safeString(values.contactMobile);
  const facilityType = safeString(values.facilityType).trim();
  const serviceInterest = safeString(values.serviceInterest).trim();
  const location = safeString(values.location).trim();
  const message = safeString(values.message);

  if (!facilityName) {
    errors.facilityName = 'Please enter your organisation name.';
  } else if (facilityName.length < 2) {
    errors.facilityName = 'Organisation name must contain at least 2 characters.';
  } else if (facilityName.length > 120) {
    errors.facilityName = 'Organisation name must not exceed 120 characters.';
  }

  if (!contactName) {
    errors.contactName = 'Please enter a contact person.';
  } else if (contactName.length < 2) {
    errors.contactName = 'Please enter a valid contact name.';
  } else if (contactName.length > 80) {
    errors.contactName = 'Contact name must not exceed 80 characters.';
  }

  if (!contactMobile.trim()) {
    errors.contactMobile = 'Please enter your mobile number.';
  } else if (!isValidIndianMobile(contactMobile)) {
    errors.contactMobile = 'Enter a valid Indian mobile number.';
  }

  if (!facilityType) {
    errors.facilityType = 'Please select your organisation type.';
  }

  if (!serviceInterest) {
    errors.serviceInterest = 'Please select your required service.';
  }

  if (!location) {
    errors.location = 'Please enter your organisation location.';
  } else if (location.length > 120) {
    errors.location = 'Location must not exceed 120 characters.';
  }

  if (message.length > 1000) {
    errors.message = 'Message must not exceed 1000 characters.';
  }

  return errors;
}

/* APPOINTMENT WHATSAPP MESSAGE */

export function buildAppointmentMessage(values = {}) {
  return [
    'Hello Erode X-Ray, I would like to enquire about an X-ray appointment.',
    '',
    'PATIENT DETAILS',
    '------------------------------',
    `Name: ${safeString(values.patientName).trim()}`,
    `Phone: ${normalisePhone(values.mobile)}`,
    '',
    'SERVICE DETAILS',
    '------------------------------',
    `X-Ray service: ${safeString(values.service)}`,
    `Service type: ${safeString(values.serviceType)}`,
    `Location: ${safeString(values.address).trim()}`,
    '',
    'PREFERRED SCHEDULE',
    '------------------------------',
    `Date: ${safeString(values.date)}`,
    `Time: ${safeString(values.time)}`,
    '',
    'ADDITIONAL REQUIREMENTS',
    safeString(values.requirements).trim() || 'None',
    '',
    'I understand this is an enquiry and the appointment is subject to confirmation by your team.',
  ].join('\n');
}

/* BUSINESS PARTNERSHIP WHATSAPP MESSAGE */

export function buildPartnershipMessage(values = {}) {
  return [
    'BUSINESS PARTNERSHIP ENQUIRY',
    '==============================',
    '',
    'Hello Erode X-Ray, we would like to discuss mobile imaging support for our organisation.',
    '',
    'ORGANISATION DETAILS',
    '------------------------------',
    `Organisation: ${safeString(values.facilityName).trim()}`,
    `Organisation type: ${safeString(values.facilityType)}`,
    `Location: ${safeString(values.location).trim()}`,
    '',
    'SERVICE REQUIREMENTS',
    '------------------------------',
    `Required service: ${safeString(values.serviceInterest)}`,
    `Estimated monthly volume: ${safeString(values.monthlyVolume).trim() || 'Not specified'}`,
    '',
    'CONTACT DETAILS',
    '------------------------------',
    `Contact person: ${safeString(values.contactName).trim()}`,
    `Mobile: ${normalisePhone(values.contactMobile)}`,
    '',
    'ADDITIONAL REQUIREMENTS',
    safeString(values.message).trim() || 'Please contact us to discuss our requirements.',
    '',
    'We would like to discuss the possibility of working with Erode X-Ray. Please contact us.',
  ].join('\n');
}
