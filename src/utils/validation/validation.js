const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseDateInput(value) {
  const parts = value.split('-').map(Number);
  if (parts.length !== 3 || parts.some((part) => !Number.isInteger(part))) return null;

  const [year, month, day] = parts;
  const parsed = new Date(year, month - 1, day);

  // Ensure overflow dates like 2026-02-31 are treated as invalid.
  if (
    parsed.getFullYear() !== year
    || parsed.getMonth() !== month - 1
    || parsed.getDate() !== day
  ) {
    return null;
  }

  return parsed;
}

export function validateRegisterForm(values) {
  const errors = {};

  if (!values.stageName.trim()) errors.stageName = 'Stage name is required.';
  if (!values.realName.trim()) errors.realName = 'Real name is required.';
  if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Enter a valid email address.';
  if (!values.city.trim()) errors.city = 'Location is required.';
  if (!values.experience) errors.experience = 'Select your experience.';
  if (values.bio.trim().length < 20) errors.bio = 'Bio must be at least 20 characters.';
  if (!values.genres.length) errors.genres = 'Select at least one genre.';

  const rate = Number(values.hourlyRate);
  if (!Number.isFinite(rate) || rate <= 0) errors.hourlyRate = 'Hourly rate must be greater than 0.';
  if (!values.availability) errors.availability = 'Select your availability.';

  return errors;
}

export function validateBookingForm(values) {
  const errors = {};

  if (!values.eventName.trim()) errors.eventName = 'Event name is required.';
  if (!values.eventDate) {
    errors.eventDate = 'Event date is required.';
  } else {
    const selected = parseDateInput(values.eventDate);
    if (!selected) {
      errors.eventDate = 'Event date is invalid.';
    }

    const now = new Date();
    now.setHours(0, 0, 0, 0);

    if (selected && selected < now) errors.eventDate = 'Event date cannot be in the past.';
  }

  if (!values.venue.trim()) errors.venue = 'Venue is required.';
  if (!values.eventType) errors.eventType = 'Select an event type.';
  if (values.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
  if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Enter a valid email address.';

  return errors;
}


