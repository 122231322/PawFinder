import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PawIcon from '../components/PawIcon';
import FavoriteHeartButton from '../components/FavoriteHeartButton';
import { fetchPets } from '../utils/petsApi';
import { QUICK_MATCH_QUESTIONS, matchPetsToAnswers } from '../utils/quickMatch';
import './QuickMatch.css';

function QuickMatch() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const [stage, setStage] = useState('intro'); // 'intro' | 'quiz' | 'results'
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    let isMounted = true;

    async function loadPets() {
      try {
        setLoading(true);
        setError('');
        const data = await fetchPets();
        if (isMounted) {
          setPets(data.filter((pet) => String(pet?.status || '').trim().toLowerCase() === 'available'));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load available pets right now.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadPets();
    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  const totalQuestions = QUICK_MATCH_QUESTIONS.length;
  const activeQuestion = QUICK_MATCH_QUESTIONS[currentStep];
  const selectedValue = activeQuestion ? answers[activeQuestion.id] : undefined;
  const progressPercent = Math.round(((currentStep + 1) / totalQuestions) * 100);

  const matches = useMemo(() => {
    if (stage !== 'results') return [];
    return matchPetsToAnswers(pets, answers);
  }, [stage, pets, answers]);

  const handleStartQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setStage('quiz');
  };

  const handleSelectOption = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleNext = () => {
    if (!selectedValue) return;
    if (currentStep < totalQuestions - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setStage('results');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    } else {
      setStage('intro');
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentStep(0);
    setStage('quiz');
  };

  const topMatch = matches[0] || null;
  const secondaryMatches = matches.slice(1);

  return (
    <section className="page-section quick-match-page">
      <div className="container quick-match-container">
        {loading && (
          <div className="qm-card qm-state-card">
            <PawIcon size={34} withCircle circleBg="var(--color-pastel-pink)" />
            <h1>Preparing Quick Match...</h1>
            <p>Gathering our currently available companions so we can match you thoughtfully.</p>
          </div>
        )}

        {!loading && error && (
          <div className="qm-card qm-state-card">
            <PawIcon size={34} withCircle circleBg="var(--color-pastel-pink)" />
            <h1>Could Not Load Pets</h1>
            <p>{error}</p>
            <div className="qm-actions-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setRetryCount((c) => c + 1)}
              >
                Try Again
              </button>
              <Link to="/pets" className="btn btn-secondary">
                Browse Find a Pet
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && pets.length === 0 && (
          <div className="qm-card qm-state-card">
            <PawIcon size={34} withCircle circleBg="var(--color-pastel-pink)" />
            <h1>No Adoptable Pets Listed Right Now</h1>
            <p>
              Every pet in our current listings has already found a home or is pending adoption.
              Check back soon or browse our Lost &amp; Found board.
            </p>
            <div className="qm-actions-row">
              <Link to="/pets" className="btn btn-primary">
                Visit Find a Pet
              </Link>
              <Link to="/lost-found" className="btn btn-secondary">
                Explore Lost &amp; Found
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && pets.length > 0 && stage === 'intro' && (
          <div className="qm-card qm-intro-card qm-animate-in">
            <div className="qm-intro-badge">
              <PawIcon size={18} color="var(--color-bright-pink)" />
              <span>Quick Match</span>
            </div>

            <h1>Find a Companion Who Fits Your World</h1>
            <p className="qm-intro-lead">
              Answer {totalQuestions} quick, friendly questions about your home, daily routine, and
              preferences. We&apos;ll compare your answers against{' '}
              <strong>{pets.length}</strong>{' '}
              {pets.length === 1 ? 'pet currently available' : 'pets currently available'} for
              adoption on PawFinder.
            </p>

            <div className="qm-intro-highlights">
              <div className="qm-highlight-pill">
                <span className="qm-highlight-dot" aria-hidden="true" />
                <span>Uses real, currently available listings</span>
              </div>
              <div className="qm-highlight-pill">
                <span className="qm-highlight-dot" aria-hidden="true" />
                <span>Explains why each companion suits you</span>
              </div>
              <div className="qm-highlight-pill">
                <span className="qm-highlight-dot" aria-hidden="true" />
                <span>Takes under a minute</span>
              </div>
            </div>

            <p className="qm-disclaimer">
              Quick Match is a helpful starting guide based on listing details, not a guarantee—meeting
              and chatting with a caregiver is always the best next step.
            </p>

            <div className="qm-actions-row">
              <button
                type="button"
                className="btn btn-primary qm-start-btn"
                onClick={handleStartQuiz}
              >
                Start Quick Match
              </button>
              <Link to="/pets" className="btn btn-secondary">
                Browse All Pets Instead
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && pets.length > 0 && stage === 'quiz' && activeQuestion && (
          <div key={activeQuestion.id} className="qm-card qm-quiz-card qm-animate-in">
            <div className="qm-progress-header">
              <span className="qm-step-pill">{activeQuestion.stepTitle}</span>
              <span className="qm-step-counter">
                Question {currentStep + 1} of {totalQuestions}
              </span>
            </div>

            <div
              className="qm-progress-track"
              role="progressbar"
              aria-valuenow={currentStep + 1}
              aria-valuemin={1}
              aria-valuemax={totalQuestions}
              aria-label="Quiz progress"
            >
              <div
                className="qm-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="qm-question-body">
              <h1>{activeQuestion.question}</h1>
              <p className="qm-question-subtitle">{activeQuestion.subtitle}</p>

              <div className="qm-options-grid" role="radiogroup" aria-label={activeQuestion.question}>
                {activeQuestion.options.map((option) => {
                  const isSelected = selectedValue === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      className={`qm-option-btn ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => handleSelectOption(activeQuestion.id, option.value)}
                    >
                      <span className="qm-option-radio" aria-hidden="true" />
                      <span className="qm-option-text">
                        <strong>{option.label}</strong>
                        <span>{option.hint}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="qm-quiz-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleBack}
              >
                {currentStep === 0 ? 'Back to Intro' : 'Previous'}
              </button>

              <button
                type="button"
                className="btn btn-primary"
                disabled={!selectedValue}
                onClick={handleNext}
              >
                {currentStep === totalQuestions - 1 ? 'See My Matches' : 'Next Question'}
              </button>
            </div>
          </div>
        )}

        {!loading && !error && stage === 'results' && (
          <div className="qm-results-wrap qm-animate-in">
            {topMatch ? (
              <>
                <header className="qm-results-header">
                  <div className="qm-intro-badge">
                    <PawIcon size={18} color="var(--color-bright-pink)" />
                    <span>Quick Match Results</span>
                  </div>
                  <h1>Your PawFinder match is {topMatch.pet.name}!</h1>
                  <p>
                    Based on your lifestyle and preferences, here are the most compatible available
                    companions right now.
                  </p>
                </header>

                <article className="qm-card qm-top-match-card">
                  <div className="qm-top-match-media">
                    <img
                      src={topMatch.pet.image}
                      alt={`${topMatch.pet.name}, ${topMatch.pet.species}`}
                      className="qm-top-match-img"
                    />
                    <span className="qm-fit-badge">{topMatch.fitLabel}</span>
                    <FavoriteHeartButton pet={topMatch.pet} />
                  </div>

                  <div className="qm-top-match-body">
                    <div className="qm-pet-heading">
                      <div>
                        <span className="qm-species-tag">{topMatch.pet.species}</span>
                        <h2>{topMatch.pet.name}</h2>
                      </div>
                      <span className="qm-pet-submeta">
                        {topMatch.pet.breed || topMatch.pet.species} • {topMatch.pet.age} •{' '}
                        {topMatch.pet.location}
                      </span>
                    </div>

                    {topMatch.pet.personality?.length > 0 && (
                      <div className="qm-traits-row">
                        {topMatch.pet.personality.map((trait) => (
                          <span key={trait} className="qm-trait-chip">
                            {trait}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="qm-reasons-box">
                      <h3>Why {topMatch.pet.name} fits you</h3>
                      <ul>
                        {topMatch.reasons.map((reason) => (
                          <li key={reason}>{reason}</li>
                        ))}
                      </ul>
                    </div>

                    <p className="qm-pet-desc">{topMatch.pet.description}</p>

                    <div className="qm-actions-row">
                      <Link to={`/pets/${topMatch.pet.id}`} className="btn btn-primary">
                        Meet {topMatch.pet.name} &amp; Adopt
                      </Link>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={handleRetake}
                      >
                        Retake Quiz
                      </button>
                    </div>
                  </div>
                </article>

                {secondaryMatches.length > 0 && (
                  <div className="qm-more-section">
                    <h2 className="qm-more-title">More Great Matches for You</h2>
                    <div className="qm-more-grid">
                      {secondaryMatches.map(({ pet, fitLabel, reasons }) => (
                        <article key={pet.id} className="qm-card qm-secondary-card">
                          <div className="qm-secondary-media">
                            <img
                              src={pet.image}
                              alt={`${pet.name}, ${pet.species}`}
                              className="qm-secondary-img"
                            />
                            <span className="qm-fit-badge">{fitLabel}</span>
                            <FavoriteHeartButton pet={pet} />
                          </div>

                          <div className="qm-secondary-body">
                            <div className="qm-secondary-head">
                              <h3>{pet.name}</h3>
                              <span>
                                {pet.species} • {pet.age}
                              </span>
                            </div>
                            <p className="qm-secondary-loc">{pet.location}</p>

                            <ul className="qm-secondary-reasons">
                              {reasons.map((reason) => (
                                <li key={reason}>{reason}</li>
                              ))}
                            </ul>

                            <Link
                              to={`/pets/${pet.id}`}
                              className="btn btn-secondary qm-secondary-btn"
                            >
                              View {pet.name}&apos;s Listing
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                <div className="qm-results-footer">
                  <p className="qm-disclaimer">
                    Compatibility suggestions are a helpful guide based on available listing details,
                    not a guarantee. Open any listing to view full details and connect with the caregiver.
                  </p>
                  <Link to="/pets" className="btn btn-secondary">
                    Explore All Available Pets
                  </Link>
                </div>
              </>
            ) : (
              <div className="qm-card qm-state-card">
                <PawIcon size={34} withCircle circleBg="var(--color-pastel-pink)" />
                <h1>No Close Match Found Right Now</h1>
                <p>
                  None of our currently available listings closely matched every preference you
                  selected—for example, species or energy level. That doesn&apos;t mean you
                  can&apos;t adopt a wonderful pet! Many companions thrive once you meet them in
                  person, so feel free to explore all {pets.length} available pets or try different
                  answers.
                </p>
                <div className="qm-actions-row">
                  <Link to="/pets" className="btn btn-primary">
                    Explore All Available Pets
                  </Link>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleRetake}
                  >
                    Retake Quiz
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default QuickMatch;
