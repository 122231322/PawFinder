import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import { fetchPetById } from '../utils/petsApi';
import './PetProfile.css';

function PetProfile() {
  const { id } = useParams();

  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadPet() {
      try {
        setLoading(true);
        setError('');

        const data = await fetchPetById(id);

        if (isMounted) {
          setAnimal(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load pet profile.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadPet();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="profile-not-found">
            <h1>Loading Pet Profile...</h1>
            <p>Please wait while we fetch this lovely animal's information.</p>
          </div>
        </div>
      </section>
    );
  }

  if (error || !animal) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="profile-not-found">
            <PawIcon size={28} withCircle circleBg="var(--color-pastel-pink)" />
            <h1>{error === 'Pet not found.' ? 'Pet Not Found' : 'Something Went Wrong'}</h1>
            <p>
              {error || "We couldn't find the animal profile you were looking for."}
            </p>
            <Link to="/pets" className="btn btn-primary">
              Back to Find a Pet
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="profile-back-row">
          <Link to="/pets" className="profile-back-link">
            ← Back to Find a Pet
          </Link>
        </div>

        <div className="profile-card">
          <div className="profile-image-wrap">
            <img
              src={animal.image}
              alt={`${animal.name}, ${animal.species}`}
              className="profile-image"
            />
          </div>

          <div className="profile-details">
            <div className="profile-header">
              <span className="profile-species-badge">{animal.species}</span>
              <h1>{animal.name}</h1>
              {animal.breed && (
                <p className="profile-breed">{animal.breed}</p>
              )}
            </div>

            <dl className="profile-facts">
              <div className="profile-fact">
                <dt>Age</dt>
                <dd>{animal.age}</dd>
              </div>
              <div className="profile-fact">
                <dt>Gender</dt>
                <dd>{animal.gender}</dd>
              </div>
              <div className="profile-fact">
                <dt>Location</dt>
                <dd>{animal.location}</dd>
              </div>
            </dl>

            <div className="profile-section">
              <h2>Personality</h2>
              <div className="personality-tags">
                {(animal.personality || []).map((trait) => (
                  <span key={trait} className="personality-tag">
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="profile-section">
              <h2>About {animal.name}</h2>
              <p className="profile-description">{animal.description}</p>
            </div>

            <div className="profile-actions">
              <button type="button" className="btn btn-primary">
                <PawIcon size={18} color="var(--color-text-on-primary)" />
                <span>Adopt {animal.name}</span>
              </button>
              <Link to="/pets" className="btn btn-secondary">
                Browse More Pets
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PetProfile;
