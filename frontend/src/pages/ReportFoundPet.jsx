import { useState } from 'react';
import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import { createReport } from '../utils/reportsApi';
import { useLanguage } from '../context/LanguageContext';
import './LostFoundForm.css';

function ReportFoundPet() {
  const { t } = useLanguage();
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
      nextErrors.foundLocation = t('lf.errFoundLocation');
    }
    if (!photoDataUrl) {
      nextErrors.photo = t('lf.errFoundPhoto');
    }
    if (!contactInfo.trim()) {
      nextErrors.contactInfo = t('lf.errFoundContact');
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
      setSubmitError(err.message || t('lf.errSubmitReport'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="lf-form-back">
          <Link to="/lost-found" className="btn btn-secondary">
            ← {t('lf.backToLostFound')}
          </Link>
        </div>

        <div className="lf-form-card lf-form-card-found">
          <header className="lf-form-header">
            <PawIcon size={24} withCircle circleBg="var(--color-pastel-blue)" />
            <h1>{t('lf.foundPageTitle')}</h1>
            <p>{t('lf.foundPageSubtitle')}</p>
          </header>

          {submitted ? (
            <div className="lf-success-box" role="status">
              <h2>{t('lf.foundSuccessTitle')}</h2>
              <p>{t('lf.foundSuccessDesc')}</p>
              <Link to="/lost-found" className="btn btn-primary">
                {t('lf.viewLostFound')}
              </Link>
            </div>
          ) : (
            <form className="lf-form" onSubmit={handleSubmit} noValidate>
              {submitError && <span className="field-error">{submitError}</span>}
              <div className="lf-field">
                <label htmlFor="found-location">
                  {t('lf.foundLocationLabel')}{' '}
                  <span className="required-star">*</span>
                </label>
                <input
                  id="found-location"
                  type="text"
                  placeholder={t('lf.foundLocationPlaceholder')}
                  value={foundLocation}
                  onChange={(e) => setFoundLocation(e.target.value)}
                />
                {errors.foundLocation && (
                  <span className="field-error">{errors.foundLocation}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="found-contact">
                  {t('lf.foundContactLabel')}{' '}
                  <span className="required-star">*</span>
                </label>
                <input
                  id="found-contact"
                  type="text"
                  placeholder={t('lf.foundContactPlaceholder')}
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                />
                {errors.contactInfo && (
                  <span className="field-error">{errors.contactInfo}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="found-photo">
                  {t('lf.photoLabel')} <span className="required-star">*</span>
                </label>
                <label htmlFor="found-photo" className="btn btn-secondary upload-btn">
                  {t('lf.choosePhoto')}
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
                      alt={t('lf.foundPhotoAlt')}
                      className="photo-preview-img"
                    />
                  </div>
                )}
                {errors.photo && (
                  <span className="field-error">{errors.photo}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="found-info">{t('lf.additionalInfoLabel')}</label>
                <textarea
                  id="found-info"
                  rows={4}
                  placeholder={t('lf.foundInfoPlaceholder')}
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary lf-submit-btn"
                disabled={submitting}
              >
                {submitting ? t('lf.submitting') : t('lf.submitFoundReport')}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ReportFoundPet;
