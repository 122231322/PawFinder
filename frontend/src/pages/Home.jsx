import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import './Home.css';

const EXPLORE_CATEGORIES = [
  { label: 'Dogs', icon: '🐶', to: '/pets' },
  { label: 'Cats', icon: '🐱', to: '/pets' },
  { label: 'Bunnies', icon: '🐰', to: '/pets' },
  { label: 'Birds', icon: '🐦', to: '/pets' },
  { label: 'Other', icon: '✨', to: '/pets' },
  { label: 'All Animals', icon: 'paw', to: '/pets' },
];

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
      {/* 1. Framed Hero Banner (Reference Layout) */}
      <section className="hero-band">
        <div className="container">
          <div className="hero-card">
            <div className="hero-content">
              <span className="hero-badge">
                <img
                  src="/assets/pawfinder-paw.png"
                  alt=""
                  aria-hidden="true"
                  className="hero-badge-paw"
                />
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
        </div>
      </section>

      {/* 2. Explore Category Pill Row (Reference Layout) */}
      <section className="explore-strip" aria-labelledby="explore-heading">
        <div className="container">
          <h2 id="explore-heading" className="home-band-title">
            Explore Sweet Friends Waiting for You
          </h2>
          <div className="explore-pills">
            {EXPLORE_CATEGORIES.map((item) => (
              <Link key={item.label} to={item.to} className="explore-pill">
                <span className="explore-pill-icon" aria-hidden="true">
                  {item.icon === 'paw' ? (
                    <img
                      src="/assets/pawfinder-paw.png"
                      alt=""
                      className="explore-pill-paw"
                    />
                  ) : (
                    item.icon
                  )}
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Main Asymmetric Split Band (Reference Layout) */}
      <section className="overview-band">
        <div className="container overview-grid">
          {/* Left — Daily Animal News (replaces Pet of the Week) */}
          <div className="overview-col">
            <h2 className="home-band-title">Daily Animal News</h2>
            <article className="news-feature-card">
              <div className="news-visual" aria-hidden="true">
                <div className="news-visual-circle">
                  <img
                    src="/assets/pawfinder-paw.png"
                    alt=""
                    className="news-visual-paw"
                  />
                </div>
                <span className="news-badge">Coming Soon</span>
              </div>

              <div className="news-body">
                <h3>Daily Updates &amp; Care Tips</h3>
                <p>
                  This space is reserved for daily animal news, rescue updates,
                  and helpful pet-care stories.
                </p>
                <div className="news-actions">
                  <Link to="/pets" className="btn btn-primary news-btn">
                    Browse Pets
                  </Link>
                  <Link to="/lost-found" className="btn btn-secondary news-btn">
                    Lost &amp; Found
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Right — Stacked Easy Steps + How PawFinder Helps */}
          <div className="overview-col overview-right-stack">
            <div>
              <h2 className="home-band-title">How It Works</h2>
              <div className="compact-steps-grid">
                <div className="compact-step-card">
                  <span className="step-number">1</span>
                  <h3>Discover</h3>
                  <p>Browse adoptable pets or check lost &amp; found posts.</p>
                </div>

                <div className="compact-step-card">
                  <span className="step-number">2</span>
                  <h3>Connect</h3>
                  <p>Reach out directly to the caregiver or pet owner.</p>
                </div>

                <div className="compact-step-card">
                  <span className="step-number">3</span>
                  <h3>Find Home</h3>
                  <p>Start a loving new chapter or reunite a lost pet.</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="home-band-title">How PawFinder Helps</h2>
              <div className="compact-helps-grid">
                <article className="compact-help-card compact-help-pink">
                  <div className="compact-help-img-wrap">
                    <img
                      src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=500&q=80"
                      alt="Dog and cat resting together in a loving home"
                      className="compact-help-img"
                    />
                  </div>
                  <div className="compact-help-body">
                    <h3>Find a Home</h3>
                    <p>
                      Discover dogs and cats waiting for adoption near you.
                    </p>
                    <Link to="/pets" className="helps-link">
                      Browse Adoptable Pets →
                    </Link>
                  </div>
                </article>

                <article className="compact-help-card compact-help-blue">
                  <div className="compact-help-img-wrap">
                    <img
                      src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=500&q=80"
                      alt="Friendly dog looking ahead"
                      className="compact-help-img"
                    />
                  </div>
                  <div className="compact-help-body">
                    <h3>Lost &amp; Found</h3>
                    <p>
                      Publish missing or found pet announcements quickly.
                    </p>
                    <Link to="/lost-found" className="helps-link">
                      Explore Lost &amp; Found →
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Animals (Preserved Existing Content) */}
      <section className="featured-section">
        <div className="container">
          <div className="section-heading">
            <div className="section-title-row">
              <PawIcon size={24} withCircle circleBg="var(--color-pastel-blue)" />
              <h2>Meet Your Future Best Friend</h2>
            </div>
            <p>A few of the wonderful companions waiting to meet you.</p>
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

      {/* 5. Final Call to Action (Preserved) */}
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
