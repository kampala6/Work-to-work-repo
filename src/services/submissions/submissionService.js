const PROFILE_SUBMISSIONS_KEY = 'decibel-profile-submissions';
const BOOKING_SUBMISSIONS_KEY = 'decibel-booking-submissions';
const MAX_HISTORY = 20;

function readArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeArray(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function buildEntry(type, payload) {
  return {
    id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    createdAt: new Date().toISOString(),
    payload,
  };
}

function mergeSortedHistory() {
  const profiles = readArray(PROFILE_SUBMISSIONS_KEY);
  const bookings = readArray(BOOKING_SUBMISSIONS_KEY);

  return [...profiles, ...bookings]
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export const submissionService = {
  async saveProfileSubmission(values) {
    const current = readArray(PROFILE_SUBMISSIONS_KEY);
    const entry = buildEntry('profile', {
      stageName: values.stageName,
      realName: values.realName,
      email: values.email,
      city: values.city,
      genres: values.genres,
      hourlyRate: values.hourlyRate,
      availability: values.availability,
    });

    writeArray(PROFILE_SUBMISSIONS_KEY, [entry, ...current].slice(0, MAX_HISTORY));
    return entry;
  },

  async saveBookingSubmission(values) {
    const current = readArray(BOOKING_SUBMISSIONS_KEY);
    const entry = buildEntry('booking', {
      djName: values.djName || 'Any DJ',
      eventName: values.eventName,
      eventDate: values.eventDate,
      venue: values.venue,
      eventType: values.eventType,
      email: values.email,
    });

    writeArray(BOOKING_SUBMISSIONS_KEY, [entry, ...current].slice(0, MAX_HISTORY));
    return entry;
  },

  async getSubmissionHistory() {
    return mergeSortedHistory().slice(0, MAX_HISTORY);
  },

  async clearSubmissionHistory() {
    localStorage.removeItem(PROFILE_SUBMISSIONS_KEY);
    localStorage.removeItem(BOOKING_SUBMISSIONS_KEY);
  },

  getDraft(storageKey, initialValues) {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? { ...initialValues, ...JSON.parse(raw) } : initialValues;
    } catch {
      return initialValues;
    }
  },

  setDraft(storageKey, values) {
    localStorage.setItem(storageKey, JSON.stringify(values));
  },

  clearDraft(storageKey) {
    localStorage.removeItem(storageKey);
  },
};


