import { useState } from 'react';
import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import { createReport } from '../utils/reportsApi';
import { useLanguage } from '../context/LanguageContext';
import './LostFoundForm.css';

function ReportLostPet() {
  const { t } = useLanguage();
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
    if (!petName.trim()) nextErrors.petName = t('lf.errLostName');
    if (!petAge.trim()) nextErrors.petAge = t('lf.errLostAge');
    if (!lastLocation.trim()) {
      nextErrors.lastLocation = t('lf.errLostLocation');
    }
    if (!photoDataUrl) {
      nextErrors.photo = t('lf.errLostPhoto');
    }
    const phoneDigits = phone.replace(/[^\d]/g, '');
    if (!phone.trim()) {
      nextErrors.phone = t('lf.errLostPhone');
    } else if (phoneDigits.length < 7) {
      nextErrors.phone = t('lf.errLostPhoneInvalid');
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

        <div className="lf-form-card">
          <header className="lf-form-header">
            <PawIcon size={24} withCircle circleBg="var(--color-pastel-pink)" />
            <h1>{t('lf.lostPageTitle')}</h1>
            <p>{t('lf.lostPageSubtitle')}</p>
          </header>

          {submitted ? (
            <div className="lf-success-box" role="status">
              <h2>{t('lf.lostSuccessTitle')}</h2>
              <p>
                {t('lf.lostSuccessDescPrefix')} <strong>{petName}</strong>{' '}
                {t('lf.lostSuccessDescSuffix')}
              </p>
              <Link to="/lost-found" className="btn btn-primary">
                {t('lf.viewLostFound')}
              </Link>
            </div>
          ) : (
            <form className="lf-form" onSubmit={handleSubmit} noValidate>
              {submitError && <span className="field-error">{submitError}</span>}
              <div className="lf-field">
                <label htmlFor="lost-name">
                  {t('lf.lostNameLabel')} <span className="required-star">*</span>
                </label>
                <input
                  id="lost-name"
                  type="text"
                  placeholder={t('lf.lostNamePlaceholder')}
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                />
                {errors.petName && (
                  <span className="field-error">{errors.petName}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="lost-age">
                  {t('lf.lostAgeLabel')} <span className="required-star">*</span>
                </label>
                <input
                  id="lost-age"
                  type="text"
                  placeholder={t('lf.lostAgePlaceholder')}
                  value={petAge}
                  onChange={(e) => setPetAge(e.target.value)}
                />
                {errors.petAge && (
                  <span className="field-error">{errors.petAge}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="lost-location">
                  {t('lf.lostLocationLabel')}{' '}
                  <span className="required-star">*</span>
                </label>
                <input
                  id="lost-location"
                  type="text"
                  placeholder={t('lf.lostLocationPlaceholder')}
                  value={lastLocation}
                  onChange={(e) => setLastLocation(e.target.value)}
                />
                {errors.lastLocation && (
                  <span className="field-error">{errors.lastLocation}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="lost-phone">
                  {t('lf.lostPhoneLabel')}{' '}
                  <span className="required-star">*</span>
                </label>
                <input
                  id="lost-phone"
                  type="tel"
                  placeholder={t('lf.lostPhonePlaceholder')}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {errors.phone && (
                  <span className="field-error">{errors.phone}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="lost-photo">
                  {t('lf.photoLabel')} <span className="required-star">*</span>
                </label>
                <label htmlFor="lost-photo" className="btn btn-secondary upload-btn">
                  {t('lf.choosePhoto')}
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
                      alt={t('lf.lostPhotoAlt')}
                      className="photo-preview-img"
                    />
                  </div>
                )}
                {errors.photo && (
                  <span className="field-error">{errors.photo}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="lost-info">{t('lf.additionalInfoLabel')}</label>
                <textarea
                  id="lost-info"
                  rows={4}
                  placeholder={t('lf.lostInfoPlaceholder')}
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary lf-submit-btn"
                disabled={submitting}
              >
                {submitting ? t('lf.submitting') : t('lf.submitLostReport')}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ReportLostPet;
