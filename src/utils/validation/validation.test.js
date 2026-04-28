import { describe, expect, it } from 'vitest';
import { validateBookingForm, validateRegisterForm } from './validation';

function toLocalDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

describe('validateRegisterForm', () => {
  it('returns no errors for valid values', () => {
    const result = validateRegisterForm({
      stageName: 'DJ NOVA',
      realName: 'Nova Brown',
      email: 'nova@example.com',
      city: 'Berlin',
      experience: '3-5 years',
      bio: 'Dark techno selector with international touring experience.',
      genres: ['Techno'],
      hourlyRate: '150',
      availability: 'By request',
    });

    expect(result).toEqual({});
  });

  it('returns expected errors for invalid values', () => {
    const result = validateRegisterForm({
      stageName: ' ',
      realName: '',
      email: 'invalid-email',
      city: '',
      experience: '',
      bio: 'Too short',
      genres: [],
      hourlyRate: '0',
      availability: '',
    });

    expect(result).toMatchObject({
      stageName: 'Stage name is required.',
      realName: 'Real name is required.',
      email: 'Enter a valid email address.',
      city: 'Location is required.',
      experience: 'Select your experience.',
      bio: 'Bio must be at least 20 characters.',
      genres: 'Select at least one genre.',
      hourlyRate: 'Hourly rate must be greater than 0.',
      availability: 'Select your availability.',
    });
  });
});

describe('validateBookingForm', () => {
  it('returns no errors for valid values', () => {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const result = validateBookingForm({
      eventName: 'Warehouse Night',
      eventDate: tomorrow,
      venue: 'Volt, Berlin',
      eventType: 'Club Night',
      message: 'Need a 2-hour opening set for a 300-capacity room.',
      email: 'booker@example.com',
    });

    expect(result).toEqual({});
  });

  it('flags missing or invalid booking values', () => {
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const result = validateBookingForm({
      eventName: '',
      eventDate: yesterday,
      venue: '',
      eventType: '',
      message: 'short',
      email: 'invalid-email',
    });

    expect(result).toMatchObject({
      eventName: 'Event name is required.',
      eventDate: 'Event date cannot be in the past.',
      venue: 'Venue is required.',
      eventType: 'Select an event type.',
      message: 'Message must be at least 10 characters.',
      email: 'Enter a valid email address.',
    });
  });

  it('accepts today when provided as a date input value', () => {
    const today = toLocalDateInput(new Date());

    const result = validateBookingForm({
      eventName: 'Local Date Event',
      eventDate: today,
      venue: 'Downtown Venue',
      eventType: 'Private Party',
      message: 'Booking for a same-day evening DJ performance.',
      email: 'booker@example.com',
    });

    expect(result).toEqual({});
  });

  it('flags impossible date values', () => {
    const result = validateBookingForm({
      eventName: 'Impossible Date Event',
      eventDate: '2026-02-31',
      venue: 'Downtown Venue',
      eventType: 'Private Party',
      message: 'Booking request with invalid date should fail.',
      email: 'booker@example.com',
    });

    expect(result).toMatchObject({
      eventDate: 'Event date is invalid.',
    });
  });
});


