import { useState } from 'react';
import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import { createReport } from '../utils/reportsApi';
import './LostFoundForm.css';

function ReportLostPet() {
  const [petName, setPetName] = useState('');
  const [petAge, setPetAge] = useState('');
  const [lastLocation, setLastLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoDataUrl(reader.result);
      setErrors((prev) => ({ ...prev, photo: '' }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const nextErrors = {};
    if (!petName.trim()) nextErrors.petName = "Please enter your pet's name.";
    if (!petAge.trim()) nextErrors.petAge = "Please enter your pet's age.";
    if (!lastLocation.trim()) {
      nextErrors.lastLocation = 'Please enter the last known location.';
    }
    if (!photoDataUrl) {
      nextErrors.photo = 'Please upload a photo of your pet.';
    }
    const phoneDigits = phone.replace(/[^\d]/g, '');
    if (!phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    try {
      await createReport({
        type: 'lost',
        pet_name: petName.trim(),
        pet_age: petAge.trim(),
        location: lastLocation.trim(),
        contact: phone.trim(),
        additional_info: additionalInfo.trim(),
        photo: photoDataUrl,
      });
      setErrors({});
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Failed to submit report.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="lf-form-back">
          <Link to="/lost-found" className="btn btn-secondary">
            ← Back to Lost &amp; Found
          </Link>
        </div>

        <div className="lf-form-card">
          <header className="lf-form-header">
            <PawIcon size={24} withCircle circleBg="var(--color-pastel-pink)" />
            <h1>I Lost My Pet</h1>
            <p>
              Let&apos;s help bring your furry friend home! Please provide the
              information below so others can recognize and help find your pet.
            </p>
          </header>

          {submitted ? (
            <div className="lf-success-box" role="status">
              <h2>Lost Pet Report Submitted!</h2>
              <p>
                Your report for <strong>{petName}</strong> has been saved and
                is now visible in the Lost Animals section.
              </p>
              <Link to="/lost-found" className="btn btn-primary">
                View Lost &amp; Found
              </Link>
            </div>
          ) : (
            <form className="lf-form" onSubmit={handleSubmit} noValidate>
              {submitError && <span className="field-error">{submitError}</span>}
              <div className="lf-field">
                <label htmlFor="lost-name">
                  Pet&apos;s Name <span className="required-star">*</span>
                </label>
                <input
                  id="lost-name"
                  type="text"
                  placeholder="e.g. Luna"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                />
                {errors.petName && (
                  <span className="field-error">{errors.petName}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="lost-age">
                  Pet&apos;s Age <span className="required-star">*</span>
                </label>
                <input
                  id="lost-age"
                  type="text"
                  placeholder="e.g. 2 years"
                  value={petAge}
                  onChange={(e) => setPetAge(e.target.value)}
                />
                {errors.petAge && (
                  <span className="field-error">{errors.petAge}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="lost-location">
                  Last Known Location <span className="required-star">*</span>
                </label>
                <input
                  id="lost-location"
                  type="text"
                  placeholder="e.g. Vake Park, Tbilisi"
                  value={lastLocation}
                  onChange={(e) => setLastLocation(e.target.value)}
                />
                {errors.lastLocation && (
                  <span className="field-error">{errors.lastLocation}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="lost-phone">
                  My Phone Number <span className="required-star">*</span>
                </label>
                <input
                  id="lost-phone"
                  type="tel"
                  placeholder="e.g. +995 555 12 34 56"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {errors.phone && (
                  <span className="field-error">{errors.phone}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="lost-photo">
                  Pet&apos;s Photo <span className="required-star">*</span>
                </label>
                <label htmlFor="lost-photo" className="btn btn-secondary upload-btn">
                  Choose Photo
                </label>
                <input
                  id="lost-photo"
                  type="file"
                  accept="image/*"
                  className="sr-only-input"
                  onChange={handlePhotoChange}
                />
                {photoDataUrl && (
                  <div className="photo-preview-wrap">
                    <img
                      src={photoDataUrl}
                      alt="Lost pet preview"
                      className="photo-preview-img"
                    />
                  </div>
                )}
                {errors.photo && (
                  <span className="field-error">{errors.photo}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="lost-info">
                  Additional Information (Optional)
                </label>
                <textarea
                  id="lost-info"
                  rows={4}
                  placeholder="Describe your pet's appearance, collar, when they went missing, or any helpful details..."
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary lf-submit-btn"
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Submit Lost Pet Report'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ReportLostPet;
