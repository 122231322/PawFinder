import { Link } from 'react-router-dom';
import FavoriteHeartButton from './FavoriteHeartButton';
import SharePetButton from './SharePetButton';
import './AnimalCard.css';

function AnimalCard({ animal, onPreview }) {
  const handlePreview = () => {
    if (onPreview) {
      onPreview(animal);
    }
  };

  return (
    <article
      className="pet-card"
      onMouseEnter={handlePreview}
      onFocus={handlePreview}
      onClick={handlePreview}
    >
      <div className="pet-card-image-wrap">
        <img
          src={animal.image}
          alt={`${animal.name}, ${animal.species}`}
          className="pet-card-image"
        />
        <span className="pet-card-species">{animal.species}</span>
        <SharePetButton pet={animal} variant="icon" />
        <FavoriteHeartButton pet={animal} />
      </div>

      <div className="pet-card-body">
        <h2 className="pet-card-name">{animal.name}</h2>

        <dl className="pet-card-meta">
          <div className="pet-meta-row">
            <dt>Age</dt>
            <dd>{animal.age}</dd>
          </div>
          <div className="pet-meta-row">
            <dt>Gender</dt>
            <dd>{animal.gender}</dd>
          </div>
          <div className="pet-meta-row">
            <dt>Location</dt>
            <dd>{animal.location}</dd>
          </div>
        </dl>

        <Link to={`/pets/${animal.id}`} className="btn btn-paw-tab pet-card-btn">
          <img
            src="/assets/pawfinder-paw.png"
            alt=""
            aria-hidden="true"
            className="btn-paw-sticker"
          />
          <span>Meet {animal.name}</span>
        </Link>
      </div>
    </article>
  );
}

export default AnimalCard;
