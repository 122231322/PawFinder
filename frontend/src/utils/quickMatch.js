export const QUICK_MATCH_QUESTIONS = [
  {
    id: 'living',
    stepTitle: 'Home & Space',
    stepTitleKa: 'სახლი და სივრცე',
    question: 'What does your living space look like?',
    questionKa: 'როგორია შენი საცხოვრებელი სივრცე?',
    subtitle: 'This helps us consider how much room a companion may need.',
    subtitleKa: 'ეს გვეხმარება გავითვალისწინოთ, რამდენი სივრცე დასჭირდება მეგობარს.',
    options: [
      {
        value: 'apartment',
        label: 'Apartment or condo',
        labelKa: 'ბინა',
        hint: 'Cozy indoor space, nearby walks',
        hintKa: 'მყუდრო შიდა სივრცე, ახლომდებარე სეირნობა',
      },
      {
        value: 'house',
        label: 'House without a yard',
        labelKa: 'სახლი ეზოს გარეშე',
        hint: 'Roomy indoors with regular outdoor walks',
        hintKa: 'ფართო შიდა სივრცე რეგულარული გასეირნებით',
      },
      {
        value: 'house_yard',
        label: 'House with a yard',
        labelKa: 'სახლი ეზოთი',
        hint: 'Extra room to stretch, sniff, and play',
        hintKa: 'დამატებითი სივრცე სარბენად და სათამაშოდ',
      },
      {
        value: 'quiet_home',
        label: 'Quiet, spacious home',
        labelKa: 'მშვიდი, ფართო სახლი',
        hint: 'Peaceful setting with low daily noise',
        hintKa: 'წყნარი გარემო ნაკლები ხმაურით',
      },
    ],
  },
  {
    id: 'time',
    stepTitle: 'Daily Time',
    stepTitleKa: 'ყოველდღიური დრო',
    question: 'How much time can you dedicate to a pet each day?',
    questionKa: 'დღეში რამდენ დროს დაუთმობ მეგობარს?',
    subtitle: 'Think about walks, playtime, feeding, and quality company.',
    subtitleKa: 'გაითვალისწინე სეირნობა, თამაში, კვება და ერთად ყოფნა.',
    options: [
      {
        value: 'limited',
        label: '1–2 hours a day',
        labelKa: 'დღეში 1–2 საათი',
        hint: 'I have a busier schedule and prefer an easygoing buddy',
        hintKa: 'დატვირთული გრაფიკი მაქვს და მშვიდი მეგობარი მირჩევნია',
      },
      {
        value: 'moderate',
        label: '2–4 hours a day',
        labelKa: 'დღეში 2–4 საათი',
        hint: 'Balanced daily routines, play, and cuddles',
        hintKa: 'დაბალანსებული ყოველდღიური რუტინა, თამაში და მოფერება',
      },
      {
        value: 'plenty',
        label: '4+ hours a day',
        labelKa: 'დღეში 4+ საათი',
        hint: 'Lots of time for bonding, training, and adventures',
        hintKa: 'ბევრი დრო სწავლისთვის, თამაშისა და თავგადასავლებისთვის',
      },
    ],
  },
  {
    id: 'activity',
    stepTitle: 'Lifestyle & Energy',
    stepTitleKa: 'ცხოვრების სტილი',
    question: 'How active is your ideal daily lifestyle?',
    questionKa: 'რამდენად აქტიურია შენი ყოველდღიურობა?',
    subtitle: 'Matching energy levels keeps both you and your pet happy.',
    subtitleKa: 'ენერგიის დონის თანხვედრა ორივეს ბედნიერს გხდით.',
    options: [
      {
        value: 'relaxed',
        label: 'Calm & cozy',
        labelKa: 'მშვიდი და მყუდრო',
        hint: 'Sunny naps, gentle strolls, and quiet evenings',
        hintKa: 'მზიანი ძილი, მშვიდი სეირნობა და წყნარი საღამოები',
      },
      {
        value: 'balanced',
        label: 'Moderately active',
        labelKa: 'ზომიერად აქტიური',
        hint: 'Daily walks, playful breaks, and weekend outings',
        hintKa: 'ყოველდღიური სეირნობა, თამაში და უქმეებზე გასვლა',
      },
      {
        value: 'active',
        label: 'Very active',
        labelKa: 'ძალიან აქტიური',
        hint: 'Long outdoor adventures, fetch, and high energy',
        hintKa: 'გრძელი გასეირნებები, სირბილი და მაღალი ენერგია',
      },
    ],
  },
  {
    id: 'experience',
    stepTitle: 'Pet Experience',
    stepTitleKa: 'გამოცდილება',
    question: 'What is your experience with caring for pets?',
    questionKa: 'რა გამოცდილება გაქვს ცხოველების მოვლაში?',
    subtitle: 'Every experience level is welcome—some pets simply need extra patience.',
    subtitleKa: 'ნებისმიერი გამოცდილება მისაღებია — ზოგ ცხოველს უბრალოდ მეტი მოთმინება სჭირდება.',
    options: [
      {
        value: 'first_time',
        label: 'First-time pet parent',
        labelKa: 'პირველად მყავს ცხოველი',
        hint: 'I would love an adaptable, gentle companion',
        hintKa: 'მინდა ადვილად შესაგუებელი, მშვიდი მეგობარი',
      },
      {
        value: 'some',
        label: 'Some experience',
        labelKa: 'მცირე გამოცდილება',
        hint: 'Comfortable with everyday pet care and routines',
        hintKa: 'ვიცნობ ყოველდღიურ მოვლასა და რუტინას',
      },
      {
        value: 'experienced',
        label: 'Very experienced',
        labelKa: 'დიდი გამოცდილება',
        hint: 'Happy to guide playful, young, or expressive pets',
        hintKa: 'სიამოვნებით მოვუვლი ცელქ, ახალგაზრდა ან ენერგიულ ცხოველს',
      },
    ],
  },
  {
    id: 'animal',
    stepTitle: 'Companion Type',
    stepTitleKa: 'ცხოველის ტიპი',
    question: 'Which kind of animal are you hoping to meet?',
    questionKa: 'რომელი ცხოველის გაცნობა გსურს?',
    subtitle: 'Pick a preference or stay open to surprises.',
    subtitleKa: 'აირჩიე სასურველი სახეობა ან დარჩი ღია სიურპრიზებისთვის.',
    options: [
      {
        value: 'Dogs',
        label: 'Dogs',
        labelKa: 'ძაღლები',
        hint: 'Loyal walking buddies and playful friends',
        hintKa: 'ერთგული სასეირნო და სათამაშო მეგობრები',
      },
      {
        value: 'Cats',
        label: 'Cats',
        labelKa: 'კატები',
        hint: 'Purring companions for cozy days and play',
        hintKa: 'კრუტუნა მეგობრები მყუდრო დღეებისთვის',
      },
      {
        value: 'Other',
        label: 'Rabbits & small pets',
        labelKa: 'კურდღლები და პატარა ცხოველები',
        hint: 'Gentle, quiet companions with big charm',
        hintKa: 'ნაზები, მშვიდები და საოცრად საყვარლები',
      },
      {
        value: 'any',
        label: 'Open to any animal',
        labelKa: 'ნებისმიერი ცხოველი',
        hint: 'Show me the best fit regardless of species',
        hintKa: 'მაჩვენე საუკეთესო ვარიანტი სახეობის მიუხედავად',
      },
    ],
  },
  {
    id: 'temperament',
    stepTitle: 'Personality',
    stepTitleKa: 'ხასიათი',
    question: 'What personality traits appeal to you most?',
    questionKa: 'როგორი ხასიათი მოგწონს ყველაზე მეტად?',
    subtitle: 'We look at each pet’s listed personality and bio.',
    subtitleKa: 'ვითვალისწინებთ თითოეული ცხოველის აღწერილ ხასიათს.',
    options: [
      {
        value: 'calm',
        label: 'Calm & gentle',
        labelKa: 'მშვიდი და ნაზი',
        hint: 'Soft-natured, relaxed, and soothing company',
        hintKa: 'თბილი, აუღელვებელი და დამამშვიდებელი მეგობარი',
      },
      {
        value: 'playful',
        label: 'Playful & curious',
        labelKa: 'ცელქი და ცნობისმოყვარე',
        hint: 'Fun-loving, bright-eyed, and ready for games',
        hintKa: 'მხიარული, ენერგიული და სათამაშოდ მზად',
      },
      {
        value: 'affectionate',
        label: 'Affectionate & social',
        labelKa: 'მოსიყვარულე და კომუნიკაბელური',
        hint: 'Cuddly, friendly, and eager to bond closely',
        hintKa: 'თბილი, მეგობრული და ახლო კავშირის მოყვარული',
      },
      {
        value: 'independent',
        label: 'Clever & independent',
        labelKa: 'ჭკვიანი და დამოუკიდებელი',
        hint: 'Smart, expressive, and happy doing their own thing',
        hintKa: 'გონიერი, გამორჩეული და თავისუფალი',
      },
    ],
  },
  {
    id: 'otherPets',
    stepTitle: 'Household',
    stepTitleKa: 'ოჯახი',
    question: 'Do you already have other pets at home?',
    questionKa: 'გყავს უკვე სხვა ცხოველები სახლში?',
    subtitle: 'This helps us check for social compatibility clues in listings.',
    subtitleKa: 'ეს გვეხმარება შევამოწმოთ სხვა ცხოველებთან შეთავსება.',
    options: [
      {
        value: 'none',
        label: 'No other pets',
        labelKa: 'სხვა ცხოველები არ მყავს',
        hint: 'They will have the home to themselves',
        hintKa: 'სახლი მთლიანად მის განკარგულებაში იქნება',
      },
      {
        value: 'has_pets',
        label: 'Yes, I have other pets',
        labelKa: 'დიახ, მყავს სხვა ცხოველები',
        hint: 'Looking for someone comfortable sharing a home',
        hintKa: 'ვეძებ მეგობარს, რომელიც სხვებთან ადვილად ეგუება',
      },
    ],
  },
  {
    id: 'age',
    stepTitle: 'Life Stage',
    stepTitleKa: 'ასაკობრივი ჯგუფი',
    question: 'Do you have a preferred age group?',
    questionKa: 'რომელი ასაკობრივი ჯგუფი გირჩევნია?',
    subtitle: 'Young pets bring high energy; seniors bring peaceful companionship.',
    subtitleKa: 'ახალგაზრდები ენერგიულები არიან; ხანდაზმულები — მშვიდები და მოსიყვარულეები.',
    options: [
      {
        value: 'young',
        label: 'Young',
        labelKa: 'ახალგაზრდა',
        hint: 'Energetic, curious, and still learning',
        hintKa: 'ენერგიული, ცნობისმოყვარე და სწავლის პროცესში',
      },
      {
        value: 'adult',
        label: 'Adult',
        labelKa: 'ზრდასრული',
        hint: 'Settled personality and steady daily rhythm',
        hintKa: 'ჩამოყალიბებული ხასიათი და სტაბილური რიტმი',
      },
      {
        value: 'senior',
        label: 'Senior',
        labelKa: 'ხანდაზმული',
        hint: 'Gentle, calm, and deeply appreciative of cozy love',
        hintKa: 'ნაზი, მშვიდი და მზრუნველობის განსაკუთრებით მადლიერი',
      },
      {
        value: 'any',
        label: 'Any age works',
        labelKa: 'ნებისმიერი ასაკი',
        hint: 'Open to young, adult, or senior companions',
        hintKa: 'ღია ვარ ნებისმიერი ასაკის მეგობრისთვის',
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

function getCompatibilityLabel(score, isKa) {
  if (isKa) {
    if (score >= 78) return 'იდეალური თანხვედრა';
    if (score >= 60) return 'შესანიშნავი თანხვედრა';
    return 'კარგი თანხვედრა';
  }
  if (score >= 78) return 'Wonderful Fit';
  if (score >= 60) return 'Strong Match';
  return 'Good Match';
}

/**
 * Scores and ranks available PawFinder pets against a visitor's quiz answers.
 * Missing or incomplete pet attributes are treated neutrally so pets are never
 * unfairly penalized when a listing omits details.
 */
export function matchPetsToAnswers(pets, answers = {}, language = 'en') {
  const isKa = language === 'ka';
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
          isKa
            ? 'იდეალურად ეგუება მყუდრო შიდა სივრცეს'
            : petCategory === 'Other'
            ? `Well-suited to cozy indoor living as a ${String(pet.species || 'small companion').toLowerCase()}`
            : 'Great fit for comfortable indoor living'
        );
      } else if (isIndoorCalm || petAgeGroup === 'senior') {
        score += 10;
        reasons.push(
          isKa
            ? 'მშვიდი და ნაზი ბუნება კარგად ერგება მყუდრო სახლს'
            : 'Gentle, settled nature works well in a cozy home'
        );
      } else if (isHighEnergy) {
        score -= 8;
      } else {
        score += 4;
      }
    } else if (answers.living === 'house_yard') {
      if (petCategory === 'Dogs' || isHighEnergy) {
        score += 12;
        reasons.push(
          isKa
            ? 'შენი ეზო მას სარბენად და სათამაშოდ ფართო სივრცეს მისცემს'
            : 'Your yard gives them plenty of room to explore and play'
        );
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
        reasons.push(
          isKa
            ? 'მშვიდი რიტმი შეესაბამება დღეში 1–2 საათიან გრაფიკს'
            : 'Easygoing rhythm fits a 1–2 hour daily schedule'
        );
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
        reasons.push(
          isKa
            ? 'შენი თავისუფალი დრო იდეალურია თამაშისა და დაახლოებისთვის'
            : 'Your generous daily time is ideal for play and bonding'
        );
      }
    }

    // 4. Activity level vs temperament/description
    if (answers.activity === 'relaxed') {
      if (isIndoorCalm || petAgeGroup === 'senior') {
        score += 14;
        reasons.push(
          isKa
            ? 'მშვიდი ტემპი სრულად ემთხვევა შენს წყნარ ცხოვრების სტილს'
            : 'Calm, cozy pace matches your relaxed lifestyle'
        );
      } else if (isHighEnergy) {
        score -= 12;
      } else {
        score += 4;
      }
    } else if (answers.activity === 'balanced') {
      if (hasAnyKeyword(text, ['friendly', 'playful', 'curious', 'gentle', 'walks', 'affectionate'])) {
        score += 11;
        reasons.push(
          isKa
            ? 'თამაშისა და სიმშვიდის დაბალანსებული შეხამება'
            : 'Balanced mix of playful energy and relaxed companionship'
        );
      } else {
        score += 6;
      }
    } else if (answers.activity === 'active') {
      if (isHighEnergy || hasAnyKeyword(text, ['playful', 'brave', 'fetch', 'walks'])) {
        score += 15;
        reasons.push(
          isKa
            ? 'აქტიური და მხიარული ხასიათი უხდება შენს ენერგიულ რიტმს'
            : 'Active, spirited personality matches your energetic routine'
        );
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
          reasons.push(
            isKa
              ? 'უკვე იცის საბაზისო ბრძანებები — შესანიშნავია დამწყებთათვის'
              : 'Already knows basic commands—great for first-time adopters'
          );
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
          isKa
            ? 'ხასიათის თვისებები სრულად ემთხვევა შენს არჩევანს'
            : `Listed as ${matchedTraits.join(' & ')}, matching your personality preference`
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
        reasons.push(
          isKa
            ? 'მეგობრულია და კარგად ეგუება სხვა ცხოველებს'
            : 'Bio notes friendly, social behavior around others'
        );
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
        reasons.push(
          isKa
            ? 'ემთხვევა შენს მიერ არჩეულ ასაკობრივ ჯგუფს'
            : `Matches your ${pet.ageGroup.toLowerCase()} life-stage preference (${pet.age || pet.ageGroup})`
        );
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
        reasons.push(
          isKa
            ? 'ხასიათითა და ტემპერამენტით შეესაბამება შენს პასუხებს'
            : `Described as ${pet.personality.slice(0, 3).join(', ').toLowerCase()}`
        );
      } else {
        reasons.push(
          isKa
            ? 'შეესაბამება შენი ცხოვრების სტილის საერთო პარამეტრებს'
            : 'Compatible with your overall lifestyle preferences'
        );
      }
    }

    scored.push({
      pet,
      score,
      fitLabel: getCompatibilityLabel(score, isKa),
      reasons: reasons.slice(0, 3),
    });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 4);
}
