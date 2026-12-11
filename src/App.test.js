import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { isValidIndianMobile, normalisePhone } from './utils/whatsapp';

function futureDate(days = 3) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function getAppointmentForm() {
  return screen.getByRole('form', { name: /appointment enquiry form/i });
}

function fillAppointment(form, overrides = {}) {
  const values = {
    name: 'Ravi Kumar',
    phone: '98427 99800',
    service: 'Home Doorstep X-Ray',
    type: 'Home',
    location: '12 Gandhi Road, Erode 638001',
    date: futureDate(),
    time: 'Morning (9 am – 12 pm)',
    ...overrides,
  };
  const q = within(form);
  fireEvent.change(q.getByLabelText(/^name$/i), { target: { value: values.name } });
  fireEvent.change(q.getByLabelText(/^phone$/i), { target: { value: values.phone } });
  fireEvent.change(q.getByLabelText(/x-ray service/i), { target: { value: values.service } });
  fireEvent.change(q.getByLabelText(/service type/i), { target: { value: values.type } });
  fireEvent.change(q.getByLabelText(/^location$/i), { target: { value: values.location } });
  fireEvent.change(q.getByLabelText(/preferred date/i), { target: { value: values.date } });
  fireEvent.change(q.getByLabelText(/preferred time/i), { target: { value: values.time } });
}

describe('Erode X-Ray website', () => {
  beforeEach(() => {
    jest.spyOn(window, 'open').mockImplementation(() => null);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders the cinematic hero, navigation and all six services', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/mobile digital x-ray\.\s*at your doorstep\./i);
    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /book home x-ray/i })[0]).toHaveAttribute('href', '#appointment');
    expect(screen.getByRole('link', { name: /explore services/i })).toHaveAttribute('href', '#services');
    ['Home Visit X-Ray', 'Clinic X-Ray Support', 'OT Imaging Support', 'ICU & Bedside X-Ray', 'Factory X-Ray Service', 'Pet Clinic X-Ray'].forEach((title) => {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    });
    const phoneLinks = screen.getAllByRole('link', { name: '+91 98427 99800' });
    expect(phoneLinks.some((link) => link.getAttribute('href') === 'tel:+919842799800')).toBe(true);
  });

  test('keeps the Erode FAQ and service-area messaging', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /x-ray in erode: your questions answered/i })).toBeInTheDocument();
    expect(screen.getByText(/do you provide a home x-ray service in erode/i)).toBeInTheDocument();
    expect(screen.getByText(/exact location and is confirmed by our team/i)).toBeInTheDocument();
  });

  test('opens and closes the mobile navigation', async () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: /open navigation menu/i });

    await userEvent.click(toggle);
    expect(screen.getByRole('button', { name: /close navigation menu/i })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: /mobile navigation/i })).toBeInTheDocument();

    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: /open navigation menu/i })).toHaveAttribute('aria-expanded', 'false');
  });

  test('preselects the service when enquiring from a service card', async () => {
    render(<App />);

    await userEvent.click(screen.getByRole('link', { name: /enquire about clinic x-ray support/i }));

    expect(within(getAppointmentForm()).getByLabelText(/x-ray service/i)).toHaveValue('Clinic X-Ray Support');
  });

  test('sends a valid enquiry to WhatsApp without implying confirmation', () => {
    render(<App />);
    const form = getAppointmentForm();

    fillAppointment(form);
    fireEvent.submit(form);

    expect(window.open).toHaveBeenCalledTimes(1);
    const [url] = window.open.mock.calls[0];
    expect(url).toContain('https://wa.me/919842738800?text=');
    const message = decodeURIComponent(url.split('text=')[1]);
    expect(message).toContain('Name: Ravi Kumar');
    expect(message).toContain('Phone: 9842799800');
    expect(message).toContain('subject to confirmation');
    expect(within(form).getByRole('status')).toHaveTextContent(/pending confirmation/i);
  });

  test('validates required fields before opening WhatsApp', () => {
    render(<App />);
    const form = getAppointmentForm();

    fireEvent.submit(form);

    expect(window.open).not.toHaveBeenCalled();
    expect(within(form).getAllByRole('alert').length).toBeGreaterThanOrEqual(6);
    expect(within(form).queryByRole('status')).not.toBeInTheDocument();
  });

  test('rejects invalid mobile numbers and past dates', () => {
    render(<App />);
    const form = getAppointmentForm();

    fillAppointment(form, { phone: '12345', date: '2020-01-01' });
    fireEvent.submit(form);

    expect(window.open).not.toHaveBeenCalled();
    expect(within(form).getByText(/valid 10-digit indian mobile number/i)).toBeInTheDocument();
    expect(within(form).getByText(/today or a future date/i)).toBeInTheDocument();
  });

  test('normalises Indian mobile numbers', () => {
    expect(normalisePhone('+91 98427 99800')).toBe('9842799800');
    expect(isValidIndianMobile('098427 99800')).toBe(true);
    expect(isValidIndianMobile('5842799800')).toBe(false);
  });
});
