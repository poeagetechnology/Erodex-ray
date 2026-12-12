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
  whatsappNumber: '919842738800',
  whatsappDisplay: '+91 98427 38800',
  phoneHref: 'tel:+919842799800',
  phoneDisplay: '+91 98427 99800',
  location: 'Erode and nearby districts, Tamil Nadu, India',
  // Fill these in once confirmed; the contact section renders them automatically.
  email: '',
  hours: '',
  address: '',
  mapsEmbedUrl: '',
  mapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Erode,Tamil+Nadu,India',
};


export const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Why us', href: '/about#why-us' },
  { label: 'Service area', href: '/service-areas' },
  { label: 'Contact', href: '/contact' },
];


export const services = [
  {
    id: 'home',
    number: '01',
    title: 'Home Visit X-Ray',
    description: 'Doorstep mobile digital X-ray service at home, subject to location, clinical suitability and confirmation.',
    image: images.homeCareHands,
    alt: 'Home care and patient support',
    position: 'center',
    layout: 'home',
  },
  {
    id: 'clinic',
    number: '02',
    title: 'Clinic X-Ray Support',
    description: 'Mobile digital X-ray support for clinics and healthcare centres.',
    image: images.clinicalRoom,
    alt: 'Clinical examination room',
    position: 'center',
    layout: 'portable',
  },
  {
    id: 'ot',
    number: '03',
    title: 'OT Imaging Support',
    description: 'Mobile imaging support for operation theatre requirements, coordinated with the facility team.',
    image: images.digitalRadiography,
    alt: 'Digital radiography equipment',
    position: 'center',
    layout: 'bedside',
  },
  {
    id: 'icu',
    number: '04',
    title: 'ICU & Bedside X-Ray',
    description: 'Portable bedside imaging support for patients who may not be able to travel.',
    image: images.mobileXrayUnit,
    alt: 'Portable mobile X-ray unit',
    position: '50% 38%',
    layout: 'digital',
  },
  {
    id: 'factory',
    number: '05',
    title: 'Factory X-Ray Service',
    description: 'Enquire about mobile X-ray service arrangements at factories and workplaces.',
    image: images.hospitalReception,
    alt: 'Healthcare service reception area',
    position: 'center 55%',
    layout: 'chest',
  },
  {
    id: 'pet',
    number: '06',
    title: 'Pet Clinic X-Ray',
    description: 'Enquire about mobile X-ray support for veterinary and pet clinics.',
    image: images.healthcareTeam,
    alt: 'Healthcare team',
    position: 'center',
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
  'Operation theatres (OT)',
  'ICU & bedside patients',
  'Factories',
  'Pet clinics',
];

export const timeSlots = [
  'Morning (9 am – 12 pm)',
  'Afternoon (12 pm – 4 pm)',
  'Evening (4 pm – 7 pm)',
  'Flexible',
  'Any time – please confirm availability',
];
