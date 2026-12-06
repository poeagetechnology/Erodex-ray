import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

describe('Erode X-Ray website', () => {
  beforeEach(() => {
    jest.spyOn(window, 'open').mockImplementation(() => null);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders the service information and primary navigation', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/20 years of experience/i);
    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /imaging support, where you need it/i })).toBeInTheDocument();
    expect(screen.getByText(/service in other locations is not confirmed/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /call \+91 98427 99800/i })).toHaveAttribute('href', 'tel:+919842799800');
  });

  test('renders the Erode FAQ section', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /x-ray in erode: your questions answered/i })).toBeInTheDocument();
    expect(screen.getByText(/do you provide a home x-ray service in erode/i)).toBeInTheDocument();
  });

  test('submits appointment details to WhatsApp and does not imply confirmation', () => {
    render(<App />);
    const form = screen.getByRole('heading', { name: /appointment details/i }).closest('form');

    const appointment = within(form);
    fireEvent.change(appointment.getByLabelText(/patient name/i), { target: { value: 'Ravi Kumar' } });
    fireEvent.change(appointment.getByLabelText(/mobile number/i), { target: { value: '9842799800' } });
    fireEvent.change(appointment.getByLabelText(/required x-ray service/i), { target: { value: 'Home doorstep X-ray' } });
    fireEvent.change(appointment.getByLabelText(/service type/i), { target: { value: 'Home' } });
    fireEvent.change(appointment.getByLabelText(/complete address/i), { target: { value: 'Erode, Tamil Nadu' } });
    fireEvent.change(appointment.getByLabelText(/preferred date/i), { target: { value: '2027-01-05' } });
    fireEvent.change(appointment.getByLabelText(/preferred time/i), { target: { value: 'Morning (9 am – 12 pm)' } });
    fireEvent.submit(form);

    expect(window.open).toHaveBeenCalledWith(expect.stringContaining('https://wa.me/919842799800?text='), '_blank', 'noopener,noreferrer');
    expect(screen.getByRole('link', { name: /open whatsapp/i })).toHaveAttribute('href', expect.stringContaining('Ravi%20Kumar'));
    expect(screen.getByRole('status')).toHaveTextContent(/appointment is pending confirmation/i);
  });

  test('requires a valid appointment form before opening WhatsApp', () => {
    render(<App />);
    const form = screen.getByRole('heading', { name: /appointment details/i }).closest('form');

    fireEvent.submit(form);

    expect(window.open).not.toHaveBeenCalled();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
