import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import './Home.css';

const SAMPLE_ANIMALS = [
  {
    id: 1,
    name: 'Luna',
    species: 'Dog',
    age: '2 years',
    location: 'Tbilisi',
    image:
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    name: 'Milo',
    species: 'Cat',
    age: '1 year',
    location: 'Batumi',
    image:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    name: 'Bella',
    species: 'Dog',
    age: '3 years',
    location: 'Kutaisi',
    image:
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    name: 'Simba',
    species: 'Cat',
    age: '8 months',
    location: 'Tbilisi',
    image:
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80',
  },
];

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section (Preserved) */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-badge">
              <PawIcon size={18} color="var(--color-warm-brown)" />
              <span>PawFinder</span>
            </span>
            <h1 className="hero-slogan">ყველა თათს — თავისი სახლი</h1>
            <p className="hero-description">
              A warm, community-driven platform helping homeless animals find
              loving families and reuniting lost pets with the people who love
              them.
            </p>
            <div className="hero-actions">
              <Link to="/pets" className="btn btn-primary">
                Find a Pet
              </Link>
              <Link to="/lost-found" className="btn btn-secondary">
                Lost &amp; Found
              </Link>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-image-frame">
              <img
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80"
                alt="Happy dogs running together outdoors"
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section A — How PawFinder Helps */}
      <section className="helps-section">
        <div className="container">
          <div className="section-heading">
            <div className="section-title-row">
              <PawIcon size={24} withCircle circleBg="var(--color-pastel-pink)" />
              <h2>How PawFinder Helps</h2>
            </div>
            <p>
              Every animal deserves safety, care, and a place to belong.
            </p>
          </div>

          <div className="helps-grid">
            <article className="helps-card helps-card-pink">
              <div className="helps-card-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=700&q=80"
                  alt="Dog and cat resting together in a loving home"
                  className="helps-card-image"
                />
              </div>
              <div className="helps-card-body">
                <h3>Find a Home</h3>
                <p>
                  Discover homeless dogs and cats waiting for adoption. Browse
                  available animals and connect directly with their caregivers
                  to give them a safe, loving forever home.
                </p>
                <Link to="/pets" className="helps-link">
                  Browse Adoptable Pets →
                </Link>
              </div>
            </article>

            <article className="helps-card helps-card-blue">
              <div className="helps-card-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=700&q=80"
                  alt="Friendly dog looking ahead"
                  className="helps-card-image"
                />
              </div>
              <div className="helps-card-body">
                <h3>Lost &amp; Found</h3>
                <p>
                  Publish lost or found pet announcements in seconds. Share key
                  details with the community so missing pets can reunite with
                  their worried families faster.
                </p>
                <Link to="/lost-found" className="helps-link">
                  Explore Lost &amp; Found →
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section B — How It Works */}
      <section className="steps-section">
        <div className="container steps-container">
          <PawIcon
            size={34}
            color="var(--color-bright-pink)"
            className="deco-paw deco-paw-left"
          />
          <PawIcon
            size={28}
            color="var(--color-bright-pink)"
            className="deco-paw deco-paw-right"
          />

          <div className="section-heading">
            <div className="section-title-row">
              <PawIcon size={24} withCircle circleBg="var(--color-surface)" />
              <h2>How It Works</h2>
            </div>
            <p>Three simple steps to make a difference.</p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">1</span>
              <h3>Discover</h3>
              <p>
                Browse available animals looking for adoption or check
                lost-and-found announcements in your area.
              </p>
            </div>

            <div className="step-card">
              <span className="step-number">2</span>
              <h3>Connect</h3>
              <p>
                Reach out to the caregiver, rescuer, or pet owner responsible
                for the animal.
              </p>
            </div>

            <div className="step-card">
              <span className="step-number">3</span>
              <h3>Find Home</h3>
              <p>
                Help an animal start a new chapter with a loving family or
                return safely home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section C — Featured Animals */}
      <section className="featured-section">
        <div className="container">
          <div className="section-heading">
            <div className="section-title-row">
              <PawIcon size={24} withCircle circleBg="var(--color-pastel-blue)" />
              <h2>Meet Your Future Best Friend</h2>
            </div>
            <p>
              A few of the wonderful companions waiting to meet you.
            </p>
          </div>

          <div className="featured-grid">
            {SAMPLE_ANIMALS.map((animal) => (
              <article key={animal.id} className="animal-card">
                <div className="animal-image-wrap">
                  <img
                    src={animal.image}
                    alt={`${animal.name}, ${animal.species}`}
                    className="animal-image"
                  />
                  <span className="animal-species-badge">{animal.species}</span>
                </div>
                <div className="animal-card-body">
                  <h3>{animal.name}</h3>
                  <ul className="animal-meta">
                    <li>
                      <strong>Age:</strong> {animal.age}
                    </li>
                    <li>
                      <strong>Location:</strong> {animal.location}
                    </li>
                  </ul>
                  <Link to="/pets" className="btn btn-secondary animal-btn">
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section D — Final Call to Action */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-banner">
            <PawIcon
              size={30}
              color="var(--color-bright-pink)"
              className="cta-deco-paw cta-deco-1"
            />
            <PawIcon
              size={24}
              color="var(--color-bright-pink)"
              className="cta-deco-paw cta-deco-2"
            />

            <PawIcon
              size={32}
              withCircle
              circleBg="var(--color-surface)"
              className="cta-main-paw"
            />
            <h2>Every Paw Deserves a Home</h2>
            <p>
              Whether you are ready to adopt or want to help reunite a lost pet,
              your kindness can change a life today.
            </p>
            <Link to="/pets" className="btn btn-primary">
              Find a Pet
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
