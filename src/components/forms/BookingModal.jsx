import { useEffect, useState } from 'react';
import { usePersistedForm } from '../../hooks/forms/usePersistedForm';
import { validateBookingForm } from '../../utils/validation/validation';

const INITIAL_VALUES = {
  djName: '',
  eventName: '',
  eventDate: '',
  venue: '',
  eventType: 'Club Night',
  message: '',
  email: '',
};

export function BookingModal({ isOpen, prefilledDjName, onClose, onSubmitSuccess, onBookingSubmitted }) {
  const { values, setValues, reset } = usePersistedForm('decibel-booking-draft', INITIAL_VALUES);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (prefilledDjName) {
      setValues((prev) => ({ ...prev, djName: prefilledDjName }));
    }
  }, [prefilledDjName, setValues]);

  const setField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = validateBookingForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) return;

    await onBookingSubmitted?.(values);

    onSubmitSuccess('Booking request sent!');
    reset();
    setErrors({});
    onClose();
  };

  return (
    <div className={`modal-overlay${isOpen ? ' open' : ''}`} onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Book a DJ">
        <button type="button" className="modal-close" onClick={onClose}>x</button>
        <div className="modal-title">Book a DJ</div>
        <div className="modal-sub">{values.djName ? `Booking request for ${values.djName}` : 'Fill in your event details'}</div>

        <form className="modal-form" onSubmit={submit} noValidate>
          <div className="form-group">
            <label>DJ Name</label>
            <input type="text" value={values.djName} onChange={(e) => setField('djName', e.target.value)} placeholder="Leave blank to browse all" />
          </div>
          <div className="form-group">
            <label>Event Name</label>
            <input className={errors.eventName ? 'is-invalid' : ''} type="text" value={values.eventName} onChange={(e) => setField('eventName', e.target.value)} placeholder="Your event name" />
            {errors.eventName && <p className="error-text">{errors.eventName}</p>}
          </div>
          <div className="form-group">
            <label>Event Date</label>
            <input className={errors.eventDate ? 'is-invalid' : ''} type="date" value={values.eventDate} onChange={(e) => setField('eventDate', e.target.value)} />
            {errors.eventDate && <p className="error-text">{errors.eventDate}</p>}
          </div>
          <div className="form-group">
            <label>Venue / Location</label>
            <input className={errors.venue ? 'is-invalid' : ''} type="text" value={values.venue} onChange={(e) => setField('venue', e.target.value)} placeholder="Venue name and city" />
            {errors.venue && <p className="error-text">{errors.venue}</p>}
          </div>
          <div className="form-group">
            <label>Event Type</label>
            <select className={errors.eventType ? 'is-invalid' : ''} value={values.eventType} onChange={(e) => setField('eventType', e.target.value)}>
              <option>Club Night</option>
              <option>Private Party</option>
              <option>Wedding</option>
              <option>Corporate Event</option>
              <option>Festival</option>
              <option>Other</option>
            </select>
            {errors.eventType && <p className="error-text">{errors.eventType}</p>}
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea className={errors.message ? 'is-invalid' : ''} placeholder="Tell the DJ about your vision..." style={{ minHeight: '80px' }} value={values.message} onChange={(e) => setField('message', e.target.value)} />
            {errors.message && <p className="error-text">{errors.message}</p>}
          </div>
          <div className="form-group">
            <label>Your Email</label>
            <input className={errors.email ? 'is-invalid' : ''} type="email" value={values.email} onChange={(e) => setField('email', e.target.value)} placeholder="you@example.com" />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>
          <button type="submit" className="submit-btn" style={{ width: '100%' }}>Send Booking Request -&gt;</button>
        </form>
      </div>
    </div>
  );
}


