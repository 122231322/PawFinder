export const QUICK_MATCH_QUESTIONS = [
  {
    id: 'living',
    stepTitle: 'Home & Space',
    question: 'What does your living space look like?',
    subtitle: 'This helps us consider how much room a companion may need.',
    options: [
      {
        value: 'apartment',
        label: 'Apartment or condo',
        hint: 'Cozy indoor space, nearby walks',
      },
      {
        value: 'house',
        label: 'House without a yard',
        hint: 'Roomy indoors with regular outdoor walks',
      },
      {
        value: 'house_yard',
        label: 'House with a yard',
        hint: 'Extra room to stretch, sniff, and play',
      },
      {
        value: 'quiet_home',
        label: 'Quiet, spacious home',
        hint: 'Peaceful setting with low daily noise',
      },
    ],
  },
  {
    id: 'time',
    stepTitle: 'Daily Time',
    question: 'How much time can you dedicate to a pet each day?',
    subtitle: 'Think about walks, playtime, feeding, and quality company.',
    options: [
      {
        value: 'limited',
        label: '1–2 hours a day',
        hint: 'I have a busier schedule and prefer an easygoing buddy',
      },
      {
        value: 'moderate',
        label: '2–4 hours a day',
        hint: 'Balanced daily routines, play, and cuddles',
      },
      {
        value: 'plenty',
        label: '4+ hours a day',
        hint: 'Lots of time for bonding, training, and adventures',
      },
    ],
  },
  {
    id: 'activity',
    stepTitle: 'Lifestyle & Energy',
    question: 'How active is your ideal daily lifestyle?',
    subtitle: 'Matching energy levels keeps both you and your pet happy.',
    options: [
      {
        value: 'relaxed',
        label: 'Calm & cozy',
        hint: 'Sunny naps, gentle strolls, and quiet evenings',
      },
      {
        value: 'balanced',
        label: 'Moderately active',
        hint: 'Daily walks, playful breaks, and weekend outings',
      },
      {
        value: 'active',
        label: 'Very active',
        hint: 'Long outdoor adventures, fetch, and high energy',
      },
    ],
  },
  {
    id: 'experience',
    stepTitle: 'Pet Experience',
    question: 'What is your experience with caring for pets?',
    subtitle: 'Every experience level is welcome—some pets simply need extra patience.',
    options: [
      {
        value: 'first_time',
        label: 'First-time pet parent',
        hint: 'I would love an adaptable, gentle companion',
      },
      {
        value: 'some',
        label: 'Some experience',
        hint: 'Comfortable with everyday pet care and routines',
      },
      {
        value: 'experienced',
        label: 'Very experienced',
        hint: 'Happy to guide playful, young, or expressive pets',
      },
    ],
  },
  {
    id: 'animal',
    stepTitle: 'Companion Type',
    question: 'Which kind of animal are you hoping to meet?',
    subtitle: 'Pick a preference or stay open to surprises.',
    options: [
      {
        value: 'Dogs',
        label: 'Dogs',
        hint: 'Loyal walking buddies and playful friends',
      },
      {
        value: 'Cats',
        label: 'Cats',
        hint: 'Purring companions for cozy days and play',
      },
      {
        value: 'Other',
        label: 'Rabbits & small pets',
        hint: 'Gentle, quiet companions with big charm',
      },
      {
        value: 'any',
        label: 'Open to any animal',
        hint: 'Show me the best fit regardless of species',
      },
    ],
  },
  {
    id: 'temperament',
    stepTitle: 'Personality',
    question: 'What personality traits appeal to you most?',
    subtitle: 'We look at each pet’s listed personality and bio.',
    options: [
      {
        value: 'calm',
        label: 'Calm & gentle',
        hint: 'Soft-natured, relaxed, and soothing company',
      },
      {
        value: 'playful',
        label: 'Playful & curious',
        hint: 'Fun-loving, bright-eyed, and ready for games',
      },
      {
        value: 'affectionate',
        label: 'Affectionate & social',
        hint: 'Cuddly, friendly, and eager to bond closely',
      },
      {
        value: 'independent',
        label: 'Clever & independent',
        hint: 'Smart, expressive, and happy doing their own thing',
      },
    ],
  },
  {
    id: 'otherPets',
    stepTitle: 'Household',
    question: 'Do you already have other pets at home?',
    subtitle: 'This helps us check for social compatibility clues in listings.',
    options: [
      {
        value: 'none',
        label: 'No other pets',
        hint: 'They will have the home to themselves',
      },
      {
        value: 'has_pets',
        label: 'Yes, I have other pets',
        hint: 'Looking for someone comfortable sharing a home',
      },
    ],
  },
  {
    id: 'age',
    stepTitle: 'Life Stage',
    question: 'Do you have a preferred age group?',
    subtitle: 'Young pets bring high energy; seniors bring peaceful companionship.',
    options: [
      {
        value: 'young',
        label: 'Young',
        hint: 'Energetic, curious, and still learning',
      },
      {
        value: 'adult',
        label: 'Adult',
        hint: 'Settled personality and steady daily rhythm',
      },
      {
        value: 'senior',
        label: 'Senior',
        hint: 'Gentle, calm, and deeply appreciative of cozy love',
      },
      {
        value: 'any',
        label: 'Any age works',
        hint: 'Open to young, adult, or senior companions',
      },
    ],
  },
];

function getNormalizedCategory(pet) {
  const category = String(pet?.category || '').trim().toLowerCase();
  if (category === 'dogs' || category === 'dog') return 'Dogs';
  if (category === 'cats' || category === 'cat') return 'Cats';
  if (category === 'other') return 'Other';

  const species = String(pet?.species || '').trim().toLowerCase();
  if (species === 'dog') return 'Dogs';
  if (species === 'cat') return 'Cats';
  return 'Other';
}

function getPetSearchText(pet) {
  const traits = Array.isArray(pet?.personality) ? pet.personality.join(' ') : '';
  return `${pet?.species || ''} ${pet?.breed || ''} ${traits} ${pet?.description || ''}`.toLowerCase();
}

function hasAnyKeyword(text, keywords) {
  return keywords.some((kw) => text.includes(kw));
}

function getCompatibilityLabel(score) {
  if (score >= 78) return 'Wonderful Fit';
  if (score >= 60) return 'Strong Match';
  return 'Good Match';
}

/**
 * Scores and ranks available PawFinder pets against a visitor's quiz answers.
 * Missing or incomplete pet attributes are treated neutrally so pets are never
 * unfairly penalized when a listing omits details.
 */
export function matchPetsToAnswers(pets, answers = {}) {
  if (!Array.isArray(pets) || pets.length === 0) {
    return [];
  }

  // Only recommend pets that are actually available for adoption
  const availablePets = pets.filter(
    (pet) => String(pet?.status || '').trim().toLowerCase() === 'available'
  );

  const scored = [];

  for (const pet of availablePets) {
    const petCategory = getNormalizedCategory(pet);
    const petAgeGroup = String(pet?.ageGroup || '').trim().toLowerCase();
    const traits = Array.isArray(pet?.personality)
      ? pet.personality.map((t) => String(t).trim().toLowerCase()).filter(Boolean)
      : [];
    const text = getPetSearchText(pet);

    // 1. Respect explicit species preference
    if (answers.animal && answers.animal !== 'any' && petCategory !== answers.animal) {
      continue;
    }

    let score = 40; // Neutral baseline
    const reasons = [];

    if (answers.animal && answers.animal !== 'any' && petCategory === answers.animal) {
      score += 12;
    }

    // 2. Living situation compatibility
    const isHighEnergy = hasAnyKeyword(text, ['energetic', 'active', 'fetch', 'outdoors', 'adventures']);
    const isIndoorCalm = hasAnyKeyword(text, [
      'calm',
      'quiet',
      'gentle',
      'windowsill',
      'indoor',
      'playpen',
      'peaceful',
      'cozy',
    ]);

    if (answers.living === 'apartment' || answers.living === 'quiet_home') {
      if (petCategory === 'Cats' || petCategory === 'Other') {
        score += 12;
        reasons.push(
          petCategory === 'Other'
            ? `Well-suited to cozy indoor living as a ${String(pet.species || 'small companion').toLowerCase()}`
            : 'Great fit for comfortable indoor living'
        );
      } else if (isIndoorCalm || petAgeGroup === 'senior') {
        score += 10;
        reasons.push('Gentle, settled nature works well in a cozy home');
      } else if (isHighEnergy) {
        score -= 8;
      } else {
        score += 4;
      }
    } else if (answers.living === 'house_yard') {
      if (petCategory === 'Dogs' || isHighEnergy) {
        score += 12;
        reasons.push('Your yard gives them plenty of room to explore and play');
      } else {
        score += 6;
      }
    } else if (answers.living === 'house') {
      score += 7;
    }

    // 3. Daily time available
    const needsExtraGuidance =
      petAgeGroup === 'young' ||
      hasAnyKeyword(text, ['patient family', 'eager-to-learn', 'energetic', 'active']);

    if (answers.time === 'limited') {
      if (isIndoorCalm || petCategory === 'Cats' || petCategory === 'Other' || petAgeGroup === 'senior') {
        score += 10;
        reasons.push('Easygoing rhythm fits a 1–2 hour daily schedule');
      } else if (needsExtraGuidance) {
        score -= 10;
      } else {
        score += 3;
      }
    } else if (answers.time === 'moderate') {
      score += 7;
    } else if (answers.time === 'plenty') {
      score += needsExtraGuidance ? 12 : 8;
      if (needsExtraGuidance) {
        reasons.push('Your generous daily time is ideal for play and bonding');
      }
    }

    // 4. Activity level vs temperament/description
    if (answers.activity === 'relaxed') {
      if (isIndoorCalm || petAgeGroup === 'senior') {
        score += 14;
        reasons.push('Calm, cozy pace matches your relaxed lifestyle');
      } else if (isHighEnergy) {
        score -= 12;
      } else {
        score += 4;
      }
    } else if (answers.activity === 'balanced') {
      if (hasAnyKeyword(text, ['friendly', 'playful', 'curious', 'gentle', 'walks', 'affectionate'])) {
        score += 11;
        reasons.push('Balanced mix of playful energy and relaxed companionship');
      } else {
        score += 6;
      }
    } else if (answers.activity === 'active') {
      if (isHighEnergy || hasAnyKeyword(text, ['playful', 'brave', 'fetch', 'walks'])) {
        score += 15;
        reasons.push('Active, spirited personality matches your energetic routine');
      } else if (petAgeGroup === 'senior' || hasAnyKeyword(text, ['leisurely', 'quiet'])) {
        score -= 10;
      } else {
        score += 4;
      }
    }

    // 5. Experience level
    if (answers.experience === 'first_time') {
      if (hasAnyKeyword(text, ['basic commands', 'gentle', 'calm', 'friendly', 'sweet'])) {
        score += 10;
        if (text.includes('basic commands')) {
          reasons.push('Already knows basic commands—great for first-time adopters');
        }
      } else if (hasAnyKeyword(text, ['patient family'])) {
        score -= 6;
      } else {
        score += 4; // Unknown/neutral treated fairly
      }
    } else if (answers.experience === 'some') {
      score += 6;
    } else if (answers.experience === 'experienced') {
      score += 8;
    }

    // 6. Preferred temperament
    if (answers.temperament) {
      const temperamentMap = {
        calm: ['calm', 'gentle', 'quiet', 'sweet', 'peaceful'],
        playful: ['playful', 'curious', 'energetic', 'active', 'brave'],
        affectionate: ['affectionate', 'loving', 'friendly', 'sweet', 'gentle'],
        independent: ['smart', 'clever', 'talkative', 'curious', 'quiet'],
      };
      const targetWords = temperamentMap[answers.temperament] || [];
      const matchedTraits = traits.filter((t) => targetWords.includes(t));

      if (matchedTraits.length > 0) {
        score += 14;
        reasons.push(
          `Listed as ${matchedTraits.join(' & ')}, matching your personality preference`
        );
      } else if (hasAnyKeyword(text, targetWords)) {
        score += 9;
      } else if (traits.length === 0) {
        score += 4; // Fair handling when personality tags are missing
      }
    }

    // 7. Other pets at home (neutral if listing doesn't mention other pets)
    if (answers.otherPets === 'has_pets') {
      if (hasAnyKeyword(text, ['only pet', 'no other pets', 'no other animals'])) {
        score -= 22;
      } else if (hasAnyKeyword(text, ['other dogs', 'other pets', 'other cats', 'social', 'friendly'])) {
        score += 10;
        reasons.push('Bio notes friendly, social behavior around others');
      } else {
        score += 3; // Unknown social info handled fairly without penalty
      }
    }

    // 8. Preferred age group
    if (answers.age && answers.age !== 'any') {
      if (!petAgeGroup) {
        score += 3; // Missing ageGroup handled neutrally
      } else if (petAgeGroup === answers.age) {
        score += 10;
        reasons.push(`Matches your ${pet.ageGroup.toLowerCase()} life-stage preference (${pet.age || pet.ageGroup})`);
      } else {
        score -= 6;
      }
    }

    // Keep only genuinely suitable matches
    if (score < 54) {
      continue;
    }

    // Ensure every recommended pet has at least one clear reason
    if (reasons.length === 0) {
      if (traits.length > 0) {
        reasons.push(`Described as ${pet.personality.slice(0, 3).join(', ').toLowerCase()}`);
      } else {
        reasons.push('Compatible with your overall lifestyle preferences');
      }
    }

    scored.push({
      pet,
      score,
      fitLabel: getCompatibilityLabel(score),
      reasons: reasons.slice(0, 3),
    });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 4);
}
