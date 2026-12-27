import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  deleteReport,
  fetchReports,
  getOwnerToken,
  refreshReport,
} from '../utils/reportsApi';
import './LostFound.css';

const COOLDOWN_MS = 30 * 60 * 1000;

function formatRemaining(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function LostFound() {
  const { user, isLoggedIn } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(() => Date.now());
  const [refreshingId, setRefreshingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');
  const [isSuccessFading, setIsSuccessFading] = useState(false);

  const currentUserId = user?.id || user?._id || null;

  const loadReports = async () => {
    try {
      const data = await fetchReports();
      setReports(data);
    } catch {
      setActionError('Unable to load listings from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!actionSuccess) {
      setIsSuccessFading(false);
      return;
    }

    const fadeTimer = setTimeout(() => {
      setIsSuccessFading(true);
    }, 2200);

    const removeTimer = setTimeout(() => {
      setActionSuccess('');
      setIsSuccessFading(false);
    }, 2800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [actionSuccess]);

  const handleRefresh = async (id) => {
    setRefreshingId(id);
    setActionError('');
    setActionSuccess('');
    try {
      await refreshReport(id);
      await loadReports();
    } catch (err) {
      setActionError(err.message || 'Could not refresh listing.');
    } finally {
      setRefreshingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    setActionError('');
    setActionSuccess('');
    try {
      await deleteReport(deleteTarget.id);
      setReports((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      setDeleteTarget(null);
      setActionSuccess('Listing deleted successfully.');
    } catch (err) {
      setActionError(err.message || 'Could not delete listing.');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const lostReports = reports.filter((r) => r.type === 'lost');
  const foundReports = reports.filter((r) => r.type === 'found');

  const renderReportCard = (report) => {
    const hasOwnerToken = Boolean(getOwnerToken(report.id));
    const isCreator =
      isLoggedIn &&
      ((report.creator_id &&
        currentUserId &&
        String(report.creator_id) === String(currentUserId)) ||
        (!report.creator_id && hasOwnerToken));
    const isOwner = hasOwnerToken;
    const lastRefreshedMs = new Date(report.last_refreshed_at).getTime();
    const remainingMs = Math.max(0, lastRefreshedMs + COOLDOWN_MS - now);
    const onCooldown = remainingMs > 0;

    return (
      <article key={report.id} className="lf-report-card">
        <img
          src={report.photo}
          alt={report.type === 'lost' ? report.pet_name : 'Found pet'}
          className="lf-report-img"
        />
        <div className="lf-report-body">
          <h3>{report.type === 'lost' ? report.pet_name : 'Found Pet'}</h3>
          {report.type === 'lost' && (
            <p>
              <strong>Age:</strong> {report.pet_age}
            </p>
          )}
          <p>
            <strong>
              {report.type === 'lost' ? 'Last Seen:' : 'Found At:'}
            </strong>{' '}
            {report.location}
          </p>
          <p>
            <strong>Contact:</strong> {report.contact}
          </p>
          {report.additional_info && (
            <p className="lf-report-notes">{report.additional_info}</p>
          )}
          <p className="lf-report-timestamp">
            Last refreshed:{' '}
            {new Date(report.last_refreshed_at).toLocaleString()}
          </p>

          {(isOwner || isCreator) && (
            <div className="lf-card-actions">
              {isOwner && (
                <>
                  <Link
                    to={`/lost-found/edit/${report.id}`}
                    className="btn btn-secondary lf-action-btn"
                  >
                    Edit Listing
                  </Link>
                  <button
                    type="button"
                    className="btn btn-primary lf-action-btn"
                    disabled={onCooldown || refreshingId === report.id}
                    onClick={() => handleRefresh(report.id)}
                  >
                    {refreshingId === report.id
                      ? 'Refreshing...'
                      : onCooldown
                      ? `Available in ${formatRemaining(remainingMs)}`
                      : 'Refresh Listing'}
                  </button>
                </>
              )}
              {isCreator && (
                <button
                  type="button"
                  className="btn lf-delete-btn lf-action-btn"
                  onClick={() => setDeleteTarget(report)}
                >
                  Delete
                </button>
              )}
            </div>
          )}
        </div>
      </article>
    );
  };

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <h1>Lost &amp; Found</h1>
          <p>
            Help reunite lost pets with their families. Browse or share
            announcements in the separate Lost and Found sections below.
          </p>
          <div className="lf-cta-row">
            <Link to="/lost-found/lost" className="btn btn-primary">
              I Lost My Pet
            </Link>
            <Link to="/lost-found/found" className="btn btn-secondary">
              I Found a Pet
            </Link>
          </div>
          {actionError && <p className="lf-action-error">{actionError}</p>}
          {actionSuccess && (
            <p
              className={`lf-action-success ${
                isSuccessFading ? 'is-fading' : ''
              }`}
              role="status"
            >
              {actionSuccess}
            </p>
          )}
        </header>

        <div className="lost-found-grid">
          <section
            className="lf-section lf-section-lost"
            aria-labelledby="lost-heading"
          >
            <div className="lf-header">
              <span className="lf-badge lf-badge-lost">Missing</span>
              <h2 id="lost-heading">Lost Animals</h2>
            </div>
            <p className="lf-description">
              Reports of pets that have gone missing from their homes.
            </p>
            {loading ? (
              <div className="lf-placeholder">Loading lost animal reports...</div>
            ) : lostReports.length > 0 ? (
              <div className="lf-reports-list">
                {lostReports.map(renderReportCard)}
              </div>
            ) : (
              <div className="lf-placeholder">
                Lost animal announcements will appear here.
              </div>
            )}
          </section>

          <section
            className="lf-section lf-section-found"
            aria-labelledby="found-heading"
          >
            <div className="lf-header">
              <span className="lf-badge lf-badge-found">Found</span>
              <h2 id="found-heading">Found Animals</h2>
            </div>
            <p className="lf-description">
              Reports of animals that have been found and are waiting to be
              reunited.
            </p>
            {loading ? (
              <div className="lf-placeholder">Loading found animal reports...</div>
            ) : foundReports.length > 0 ? (
              <div className="lf-reports-list">
                {foundReports.map(renderReportCard)}
              </div>
            ) : (
              <div className="lf-placeholder">
                Found animal announcements will appear here.
              </div>
            )}
          </section>
        </div>
      </div>

      {deleteTarget && (
        <div
          className="lf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lf-delete-title"
        >
          <div className="lf-modal">
            <h2 id="lf-delete-title">Delete This Listing?</h2>
            <p>
              This will permanently delete the listing for{' '}
              <strong>
                {deleteTarget.type === 'lost'
                  ? deleteTarget.pet_name
                  : 'this found pet'}
              </strong>
              . This action cannot be undone.
            </p>
            <div className="lf-modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn lf-delete-btn"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default LostFound;
