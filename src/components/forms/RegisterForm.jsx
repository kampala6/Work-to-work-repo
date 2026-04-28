import { useRef, useState } from 'react';
import { usePersistedForm } from '../../hooks/forms/usePersistedForm';
import { validateRegisterForm } from '../../utils/validation/validation';

const ALL_GENRES = ['House', 'Techno', 'Drum & Bass', 'Trance', 'Hip-Hop', 'R&B', 'Afrobeats', 'Latin', 'Funk', 'Disco', 'Reggaeton', 'EDM'];

const INITIAL_VALUES = {
  stageName: '',
  realName: '',
  email: '',
  phone: '',
  city: '',
  experience: 'Less than 1 year',
  bio: '',
  genres: ['House'],
  instagram: '',
  soundCloud: '',
  hourlyRate: '',
  availability: 'Weekends only',
};

export function RegisterForm({ onSuccessToast, onProfileSubmitted }) {
  const { values, setValues, reset } = usePersistedForm('decibel-register-draft', INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const photoInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const setField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const toggleGenre = (genre) => {
    const hasGenre = values.genres.includes(genre);
    const nextGenres = hasGenre ? values.genres.filter((item) => item !== genre) : [...values.genres, genre];
    setField('genres', nextGenres);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateRegisterForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) return;

    await onProfileSubmitted?.(values);

    onSuccessToast('Profile submitted for review!');
    reset();
    setErrors({});
  };

  return (
    <div id="register">
      <div className="section-label">Join</div>
      <div className="section-title">Register Your Profile</div>
      <div className="register-card">
        <form onSubmit={onSubmit} noValidate>
          <div className="form-grid">
            <div className="form-group">
              <label>DJ Name / Stage Name</label>
              <input className={errors.stageName ? 'is-invalid' : ''} type="text" value={values.stageName} onChange={(e) => setField('stageName', e.target.value)} placeholder="e.g. DJ NOVA" />
              {errors.stageName && <p className="error-text">{errors.stageName}</p>}
            </div>
            <div className="form-group">
              <label>Real Name</label>
              <input className={errors.realName ? 'is-invalid' : ''} type="text" value={values.realName} onChange={(e) => setField('realName', e.target.value)} placeholder="First and last name" />
              {errors.realName && <p className="error-text">{errors.realName}</p>}
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input className={errors.email ? 'is-invalid' : ''} type="email" value={values.email} onChange={(e) => setField('email', e.target.value)} placeholder="you@example.com" />
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" value={values.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="+1 000 000 0000" />
            </div>
            <div className="form-group">
              <label>City / Location</label>
              <input className={errors.city ? 'is-invalid' : ''} type="text" value={values.city} onChange={(e) => setField('city', e.target.value)} placeholder="City, Country" />
              {errors.city && <p className="error-text">{errors.city}</p>}
            </div>
            <div className="form-group">
              <label>Years of Experience</label>
              <select className={errors.experience ? 'is-invalid' : ''} value={values.experience} onChange={(e) => setField('experience', e.target.value)}>
                <option>Less than 1 year</option>
                <option>1-3 years</option>
                <option>3-5 years</option>
                <option>5-10 years</option>
                <option>10+ years</option>
              </select>
              {errors.experience && <p className="error-text">{errors.experience}</p>}
            </div>
            <div className="form-group form-full">
              <label>Bio</label>
              <textarea className={errors.bio ? 'is-invalid' : ''} value={values.bio} onChange={(e) => setField('bio', e.target.value)} placeholder="Tell the world about your sound, style, and experience..." />
              {errors.bio && <p className="error-text">{errors.bio}</p>}
            </div>
            <div className="form-group form-full">
              <label>Genres</label>
              <div className={`genre-chips ${errors.genres ? 'field-error' : ''}`}>
                {ALL_GENRES.map((genre) => (
                  <button key={genre} type="button" className={`genre-chip${values.genres.includes(genre) ? ' active' : ''}`} onClick={() => toggleGenre(genre)}>{genre}</button>
                ))}
              </div>
              {errors.genres && <p className="error-text">{errors.genres}</p>}
            </div>
            <div className="form-group form-full">
              <label>Profile Photo</label>
              <div className="upload-zone" onClick={() => photoInputRef.current?.click()}>
                <div className="upload-icon">Photo</div>
                <div className="upload-text">Click to upload your profile photo</div>
                <div className="upload-hint">JPG, PNG or WEBP - Max 5MB</div>
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(event) => {
                    if (event.target.files?.[0]) onSuccessToast('Photo ready to upload');
                  }}
                />
              </div>
            </div>
            <div className="form-group form-full">
              <label>Video Mixes</label>
              <div className="upload-zone" onClick={() => videoInputRef.current?.click()}>
                <div className="upload-icon">Video</div>
                <div className="upload-text">Upload videos of you DJing</div>
                <div className="upload-hint">MP4, MOV or YouTube link - Max 500MB</div>
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  multiple
                  style={{ display: 'none' }}
                  onChange={(event) => {
                    const count = event.target.files?.length ?? 0;
                    if (count) onSuccessToast(`${count} video(s) ready to upload`);
                  }}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Instagram</label>
              <input type="text" value={values.instagram} onChange={(e) => setField('instagram', e.target.value)} placeholder="@yourhandle" />
            </div>
            <div className="form-group">
              <label>SoundCloud / Mixcloud</label>
              <input type="text" value={values.soundCloud} onChange={(e) => setField('soundCloud', e.target.value)} placeholder="Profile URL" />
            </div>
            <div className="form-group">
              <label>Hourly Rate (USD)</label>
              <input className={errors.hourlyRate ? 'is-invalid' : ''} type="number" value={values.hourlyRate} onChange={(e) => setField('hourlyRate', e.target.value)} placeholder="e.g. 150" />
              {errors.hourlyRate && <p className="error-text">{errors.hourlyRate}</p>}
            </div>
            <div className="form-group">
              <label>Availability</label>
              <select className={errors.availability ? 'is-invalid' : ''} value={values.availability} onChange={(e) => setField('availability', e.target.value)}>
                <option>Weekends only</option>
                <option>Weekdays only</option>
                <option>Fully available</option>
                <option>By request</option>
              </select>
              {errors.availability && <p className="error-text">{errors.availability}</p>}
            </div>
          </div>
          <div className="submit-row">
            <button className="submit-btn" type="submit">Create Profile -&gt;</button>
            <p className="submit-note">Your profile will be reviewed within 24 hours and published to the platform.</p>
          </div>
        </form>
      </div>
    </div>
  );
}


