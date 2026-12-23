import { useState } from 'react';
import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import { createReport } from '../utils/reportsApi';
import './LostFoundForm.css';

function ReportFoundPet() {
  const [foundLocation, setFoundLocation] = useState('');
  const [contactInfo, setContactInfo] = useState('');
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
    if (!foundLocation.trim()) {
      nextErrors.foundLocation = 'Please enter where the pet was found.';
    }
    if (!photoDataUrl) {
      nextErrors.photo = 'Please upload a photo of the found pet.';
    }
    if (!contactInfo.trim()) {
      nextErrors.contactInfo =
        'Please provide your phone number or contact information.';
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
        type: 'found',
        location: foundLocation.trim(),
        contact: contactInfo.trim(),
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

        <div className="lf-form-card lf-form-card-found">
          <header className="lf-form-header">
            <PawIcon size={24} withCircle circleBg="var(--color-pastel-blue)" />
            <h1>I Found a Pet</h1>
            <p>
              Found a little lost friend? Share the details below to help
              reunite them with their family.
            </p>
          </header>

          {submitted ? (
            <div className="lf-success-box" role="status">
              <h2>Found Pet Report Submitted!</h2>
              <p>
                Thank you for helping! Your report has been saved and is now
                visible in the Found Animals section.
              </p>
              <Link to="/lost-found" className="btn btn-primary">
                View Lost &amp; Found
              </Link>
            </div>
          ) : (
            <form className="lf-form" onSubmit={handleSubmit} noValidate>
              {submitError && <span className="field-error">{submitError}</span>}
              <div className="lf-field">
                <label htmlFor="found-location">
                  Where the Pet Was Found <span className="required-star">*</span>
                </label>
                <input
                  id="found-location"
                  type="text"
                  placeholder="e.g. Rustaveli Avenue, Tbilisi"
                  value={foundLocation}
                  onChange={(e) => setFoundLocation(e.target.value)}
                />
                {errors.foundLocation && (
                  <span className="field-error">{errors.foundLocation}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="found-contact">
                  Finder&apos;s Phone Number or Contact Info{' '}
                  <span className="required-star">*</span>
                </label>
                <input
                  id="found-contact"
                  type="text"
                  placeholder="e.g. +995 555 98 76 54 or email"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                />
                {errors.contactInfo && (
                  <span className="field-error">{errors.contactInfo}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="found-photo">
                  Pet&apos;s Photo <span className="required-star">*</span>
                </label>
                <label htmlFor="found-photo" className="btn btn-secondary upload-btn">
                  Choose Photo
                </label>
                <input
                  id="found-photo"
                  type="file"
                  accept="image/*"
                  className="sr-only-input"
                  onChange={handlePhotoChange}
                />
                {photoDataUrl && (
                  <div className="photo-preview-wrap">
                    <img
                      src={photoDataUrl}
                      alt="Found pet preview"
                      className="photo-preview-img"
                    />
                  </div>
                )}
                {errors.photo && (
                  <span className="field-error">{errors.photo}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="found-info">
                  Additional Information (Optional)
                </label>
                <textarea
                  id="found-info"
                  rows={4}
                  placeholder="Describe the animal's appearance, behavior, condition, or circumstances in which it was found..."
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary lf-submit-btn"
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Submit Found Pet Report'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ReportFoundPet;
