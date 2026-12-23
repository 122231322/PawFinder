import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import {
  fetchReportById,
  getOwnerToken,
  updateReport,
} from '../utils/reportsApi';
import './LostFoundForm.css';

function EditReport() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [reportType, setReportType] = useState('lost');
  const [petName, setPetName] = useState('');
  const [petAge, setPetAge] = useState('');
  const [location, setLocation] = useState('');
  const [contact, setContact] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const hasOwnership = Boolean(getOwnerToken(id));

  useEffect(() => {
    let active = true;
    fetchReportById(id)
      .then((data) => {
        if (!active) return;
        setReportType(data.type);
        setPetName(data.pet_name || '');
        setPetAge(data.pet_age || '');
        setLocation(data.location || '');
        setContact(data.contact || '');
        setAdditionalInfo(data.additional_info || '');
        setPhotoDataUrl(data.photo || '');
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setSubmitError('Could not load this listing.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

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
    if (reportType === 'lost') {
      if (!petName.trim()) nextErrors.petName = "Please enter your pet's name.";
      if (!petAge.trim()) nextErrors.petAge = "Please enter your pet's age.";
    }
    if (!location.trim()) nextErrors.location = 'Please enter the location.';
    if (!contact.trim()) {
      nextErrors.contact = 'Please enter your contact information.';
    } else if (reportType === 'lost') {
      const digits = contact.replace(/[^\d]/g, '');
      if (digits.length < 7) {
        nextErrors.contact = 'Please enter a valid phone number.';
      }
    }
    if (!photoDataUrl) nextErrors.photo = 'Please keep or upload a photo.';
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSaving(true);
    setSubmitError('');
    try {
      await updateReport(id, {
        pet_name: reportType === 'lost' ? petName.trim() : null,
        pet_age: reportType === 'lost' ? petAge.trim() : null,
        location: location.trim(),
        contact: contact.trim(),
        additional_info: additionalInfo.trim(),
        photo: photoDataUrl,
      });
      setSaved(true);
    } catch (err) {
      setSubmitError(err.message || 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="lf-form-card">
            <p style={{ textAlign: 'center' }}>Loading listing...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!hasOwnership) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="lf-form-card">
            <header className="lf-form-header">
              <h1>Access Denied</h1>
              <p>You can only edit listings that you created.</p>
            </header>
            <Link to="/lost-found" className="btn btn-primary lf-submit-btn">
              Back to Lost &amp; Found
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="lf-form-back">
          <Link to="/lost-found" className="btn btn-secondary">
            ← Cancel &amp; Return
          </Link>
        </div>

        <div
          className={`lf-form-card ${
            reportType === 'found' ? 'lf-form-card-found' : ''
          }`}
        >
          <header className="lf-form-header">
            <PawIcon
              size={24}
              withCircle
              circleBg={
                reportType === 'found'
                  ? 'var(--color-pastel-blue)'
                  : 'var(--color-pastel-pink)'
              }
            />
            <h1>
              Edit {reportType === 'lost' ? 'Lost Pet' : 'Found Pet'} Listing
            </h1>
            <p>Update your announcement details below.</p>
          </header>

          {saved ? (
            <div className="lf-success-box" role="status">
              <h2>Changes Saved!</h2>
              <p>Your listing has been updated successfully.</p>
              <Link to="/lost-found" className="btn btn-primary">
                Return to Lost &amp; Found
              </Link>
            </div>
          ) : (
            <form className="lf-form" onSubmit={handleSubmit} noValidate>
              {submitError && <span className="field-error">{submitError}</span>}

              {reportType === 'lost' && (
                <>
                  <div className="lf-field">
                    <label htmlFor="edit-name">
                      Pet&apos;s Name <span className="required-star">*</span>
                    </label>
                    <input
                      id="edit-name"
                      type="text"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                    />
                    {errors.petName && (
                      <span className="field-error">{errors.petName}</span>
                    )}
                  </div>

                  <div className="lf-field">
                    <label htmlFor="edit-age">
                      Pet&apos;s Age <span className="required-star">*</span>
                    </label>
                    <input
                      id="edit-age"
                      type="text"
                      value={petAge}
                      onChange={(e) => setPetAge(e.target.value)}
                    />
                    {errors.petAge && (
                      <span className="field-error">{errors.petAge}</span>
                    )}
                  </div>
                </>
              )}

              <div className="lf-field">
                <label htmlFor="edit-location">
                  {reportType === 'lost'
                    ? 'Last Known Location'
                    : 'Where the Pet Was Found'}{' '}
                  <span className="required-star">*</span>
                </label>
                <input
                  id="edit-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                {errors.location && (
                  <span className="field-error">{errors.location}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="edit-contact">
                  {reportType === 'lost'
                    ? 'My Phone Number'
                    : "Finder's Phone Number or Contact Info"}{' '}
                  <span className="required-star">*</span>
                </label>
                <input
                  id="edit-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
                {errors.contact && (
                  <span className="field-error">{errors.contact}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="edit-photo">
                  Pet&apos;s Photo <span className="required-star">*</span>
                </label>
                <label
                  htmlFor="edit-photo"
                  className="btn btn-secondary upload-btn"
                >
                  Replace Photo
                </label>
                <input
                  id="edit-photo"
                  type="file"
                  accept="image/*"
                  className="sr-only-input"
                  onChange={handlePhotoChange}
                />
                {photoDataUrl && (
                  <div className="photo-preview-wrap">
                    <img
                      src={photoDataUrl}
                      alt="Pet preview"
                      className="photo-preview-img"
                    />
                  </div>
                )}
                {errors.photo && (
                  <span className="field-error">{errors.photo}</span>
                )}
              </div>

              <div className="lf-field">
                <label htmlFor="edit-info">
                  Additional Information (Optional)
                </label>
                <textarea
                  id="edit-info"
                  rows={4}
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                />
              </div>

              <div className="lf-edit-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate('/lost-found')}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default EditReport;
