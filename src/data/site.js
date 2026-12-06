import mobileXrayUnit from '../assets/images/mobile-xray-unit.jpg';
import xrayRoom from '../assets/images/xray-room.jpg';
import homeCareHands from '../assets/images/home-care-hands.jpg';
import clinicalRoom from '../assets/images/clinical-room.jpg';
import digitalRadiography from '../assets/images/digital-radiography.jpg';
import chestRadiograph from '../assets/images/chest-radiograph.jpg';
import hospitalReception from '../assets/images/hospital-reception.jpg';
import clinicianContact from '../assets/images/clinician-contact.jpg';
import healthcareTeam from '../assets/images/healthcare-team.jpg';

export const images = {
  mobileXrayUnit,
  xrayRoom,
  homeCareHands,
  clinicalRoom,
  digitalRadiography,
  chestRadiograph,
  hospitalReception,
  clinicianContact,
  healthcareTeam,
};

export const business = {
  name: 'Erode X-Ray',
  whatsappNumber: '919842799800',
  phoneHref: 'tel:+919842799800',
  phoneDisplay: '+91 98427 99800',
  location: 'Erode, Tamil Nadu, India',
  // Fill these in once confirmed; the contact section renders them automatically.
  email: '',
  hours: '',
  address: '',
  mapsEmbedUrl: '',
  mapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Erode,Tamil+Nadu,India',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Why us', href: '#why-us' },
  { label: 'Service area', href: '#service-area' },
  { label: 'Contact', href: '#contact' },
];

export const services = [
  {
    id: 'home',
    number: '01',
    title: 'Home Doorstep X-Ray',
    description: 'Convenient X-ray imaging at your home, subject to service availability and clinical suitability.',
    image: images.homeCareHands,
    alt: 'Hands held in a gesture of care and reassurance',
    position: 'center',
    layout: 'home',
  },
  {
    id: 'portable',
    number: '02',
    title: 'Portable X-Ray',
    description: 'Mobile diagnostic imaging support designed to make X-ray services more accessible.',
    image: images.mobileXrayUnit,
    alt: 'Mobile X-ray unit on wheels',
    position: '50% 38%',
    layout: 'portable',
  },
  {
    id: 'bedside',
    number: '03',
    title: 'Bedside X-Ray',
    description: 'Bedside imaging support for patients who may have difficulty travelling to a diagnostic facility.',
    image: images.clinicalRoom,
    alt: 'Bright clinical room with an examination bed',
    position: 'center',
    layout: 'bedside',
  },
  {
    id: 'digital',
    number: '04',
    title: 'Digital X-Ray',
    description: 'Digital radiographic imaging using suitable imaging equipment.',
    image: images.digitalRadiography,
    alt: 'Control panel of a digital radiography unit',
    position: 'center',
    layout: 'digital',
  },
  {
    id: 'chest',
    number: '05',
    title: 'Chest X-Ray',
    description: 'X-ray imaging for chest and musculoskeletal examination, based on a valid clinical referral.',
    image: images.chestRadiograph,
    alt: 'Chest radiograph',
    position: 'center 30%',
    layout: 'chest',
  },
  {
    id: 'hospital',
    number: '06',
    title: 'Hospital X-Ray Support',
    description: 'Mobile imaging support for hospitals, clinics and healthcare facilities.',
    image: images.hospitalReception,
    alt: 'Hospital reception area',
    position: 'center 55%',
    layout: 'hospital',
  },
];

export const serviceTitles = services.map((service) => service.title);

export const processSteps = [
  ['01', 'Contact', 'Call or WhatsApp our team with your enquiry.'],
  ['02', 'Share Location', 'Tell us the requested service and where imaging is needed.'],
  ['03', 'Confirm Appointment', 'We check availability and confirm the details with you.'],
  ['04', 'Receive Mobile X-Ray Service', 'Imaging is provided at the agreed location, subject to suitability and availability.'],
];

export const audience = [
  'Home patients',
  'Senior citizens',
  'Patients with limited mobility',
  'Bedside patients',
  'Hospitals',
  'Clinics',
  'Nursing homes',
  'Healthcare facilities',
];

export const timeSlots = [
  'Morning (9 am – 12 pm)',
  'Afternoon (12 pm – 4 pm)',
  'Evening (4 pm – 7 pm)',
  'Flexible',
];
