// ─────────────────────────────────────────────────────────────
//  ALL TEXT OF THE PRESENTATION LIVES HERE. Edit freely.
//  Face photos: drop  static/faces/<id>.png  (or .jpg/.webp)
// ─────────────────────────────────────────────────────────────

export const TITLE = {
  top: 'Innovation Sprint',
  main: 'Rethinking\nMorning Routines',
  course: 'Innovation Management · Semester 3'
};

export const TEAM = [
  { id: 'iaroslav', name: 'Iaroslav Pashkov', short: 'Iaroslav', matr: '37905', role: 'Researcher', color: '#4dabf7' },
  { id: 'ashal', name: 'Ashal Rizwan', short: 'Ashal', matr: '34468', role: 'Interviewer', color: '#f783ac' },
  { id: 'arham', name: 'Arham Rafique', short: 'Arham', matr: '37828', role: 'Data Wizard', color: '#69db7c' },
  { id: 'endri', name: 'Endri Lohja', short: 'Endri', matr: '29251', role: 'Idea Smith', color: '#ffa94d' },
  { id: 'ansh', name: 'Ansh Panwar', short: 'Ansh', matr: '38046', role: 'Prototyper', color: '#b197fc' },
  { id: 'mysha', name: 'Razia Islam Mysha', short: 'Mysha', matr: '34089', role: 'Storyteller', color: '#ffd43b' }
];
export const TEAM_IDS = TEAM.map((t) => t.id);

export const BRIEF = 'Innovate the morning routine.';

// The professor's Double Diamond (5 phases)
export const PHASES = ['Understand', 'Define', 'Ideate', 'Prototype', 'Test'];
export const PHASE_EDGES = ['General problem', 'Specific problem', 'Specific solution'];

// Intro: what went wrong first ("Focus problem" slide)
export const MISTAKES = [
  { icon: '🎯', t: 'Wrong place to start', d: 'We found a solution without understanding the problem' },
  { icon: '💎', t: 'Did not respect the double diamond', d: 'We cut out possible problems' },
  { icon: '💰', t: 'Business focus', d: 'Before stepping back, we focused on the business model' }
];

// random problems we shouted when we started again
export const PROBLEMS = [
  'snoozed 5 times', 'slept at 3 am', 'missed the bus', 'no time to eat', 'no clean clothes', 'phone at 2%',
  'cold coffee', 'forgot my keys', 'skipped breakfast', 'late for class', 'long commute', 'nothing in the fridge'
];

// "Where does morning start?"
export const TIMELINE = {
  events: [
    { icon: '🌙', t: 'Sleep time the night before' },
    { icon: '⏰', t: 'Wake-up time' },
    { icon: '🍳', t: 'Nutrition', key: true },
    { icon: '🚌', t: 'Commute' }
  ],
  left: 'The morning routine depends on a series of events, not just the routine itself.',
  right: 'What is the key event we can control and monetize?'
};

export const STATS = [
  { value: 2, suffix: '%', text: 'of 18–24 year olds say they never eat breakfast, but what they eat is often low in quality', src: 'dpa/YouGov (2023)' },
  { value: 63, suffix: '%', text: 'of students in Germany work alongside their studies', src: 'DZHW (2023)' },
  { value: 17, prefix: '+', suffix: '%', text: 'overall cardiovascular disease risk when skipping breakfast', src: 'Zhang et al. (2025)' },
  { value: 25, suffix: '%', text: 'higher odds of poor academic performance', src: 'Pengpid & Peltzer (2020)' }
];

export const SURVEY = {
  goal: 'Understand the breakfast habits of students',
  target: 'Full-time students in North Rhine-Westphalia',
  include: 'University students (full-time or with a part-time job), 18+, living in Germany, able to answer in English',
  exclude: 'Non-students and under-18s (no respondents were excluded)',
  method: 'Online survey (Google Forms): 21 questions, mostly closed + 2 open',
  n: 10,
  format: 'Anonymous, self-administered'
};

export const FINDINGS = [
  { big: '50%', text: 'skip breakfast at least 1–2× per week. Main reason: time constraints.' },
  { big: '3.4/5', text: 'satisfaction with their current breakfast habits', meter: 3.4 },
  { big: '70%', text: 'miss home-cooked food' },
  { big: '60%', text: 'could potentially buy food from a verified home cook' }
];
export const INTERVIEW = ['Breakfast habits', 'Food priorities', 'Price & logistics potential'];

export const PERSONA = {
  name: 'Sarah Mitch',
  age: 22,
  gender: 'Female',
  income: '€800–1,500 / month',
  location: 'Duisburg, Germany',
  job: 'International student at Hochschule Rhein-Waal, working student',
  habits: ['30–60 min for her morning routine', 'Wants convenient, time-saving solutions'],
  goals: ['Professional growth', 'Healthy, tailored nutrition'],
  pains: ['Managing workload and long shifts', 'Keeping up with cooking & grocery shopping', 'Little variety in food'],
  quote: 'I want to eat something fresh, tasty and affordable in the morning, but I don’t always have enough time or energy to prepare it myself.'
};

export const JOURNEY_BAD = [
  { icon: '⏰', title: 'No time', text: 'to plan breakfast or go shopping' },
  { icon: '☕', title: 'No breakfast', text: 'has to find a place to eat' },
  { icon: '😤', title: 'Frustration', text: 'grabs food on the run' }
];

export const TRUST =
  'Sarah prefers home-made food, but she has no time to cook. She is open to buying from strangers, but she’s afraid to: there’s no verification, no ratings, and no way to be sure about the quality.';

export const HMW = {
  text: 'How might we help Sarah, an international student with a part-time job, start her morning with a fresh, affordable meal that tastes like home, without losing sleep or worrying who made it?',
  keys: ['fresh', 'affordable', 'tastes like home', 'who made it']
};
export const KEYS = ['Fresh', 'Affordable', 'Tastes like home', 'Trusted'];

export const IDEA_WORDS = [
  'smart fridge', 'coffee robot', 'food barter', 'bread subscription', 'smoothie box', 'pre-order',
  'campus pickup', 'meal-prep club', 'breakfast bus', 'overnight oats', 'cook ratings', 'dorm kitchen',
  'tiffin', 'home cooks', 'student prices', 'alarm + toast', 'vending 2.0', 'breakfast swap'
];

export const CHAIN = [
  'Pre-order breakfast the evening before',
  'Pick it up near campus',
  'Cooked by local students',
  'Cooks get ratings and profiles',
  'Student-friendly prices',
  'Homemade breakfast platform'
];

export const CONCEPTS = [
  { name: 'Campus smart fridges', desc: 'Grab-and-go breakfast from fridges on campus', from: 'automated coffee machine', score: 3, keys: [true, false, false, false] },
  { name: 'Dorm meal-prep club', desc: 'Students cook and share weekly batches', from: 'food barter', score: 4, keys: [false, true, true, false] },
  { name: 'Smoothie subscription', desc: 'Pre-mixed smoothies delivered every morning', from: 'bread on subscription', score: 4, keys: [true, false, false, true] },
  { name: 'Homemade Breakfast P2P', desc: 'Local cooks, pre-order, pickup', from: 'pre-order breakfast', score: 5, keys: [true, true, true, true], win: true }
];
export const SCORE_MAX = 6;
// "Why this one?" (from the deck)
export const WHY = ['Accommodates a busy schedule', 'Fresh and affordable morning meals', 'Familiar, home-style flavours and variety', 'Fits her 30–60 min morning routine', 'Verified peer cooks & ratings'];

export const SCAMPER = [
  { l: 'S', w: 'Substitute', ideas: ['Restaurants → home cooks', 'Fair student prices'] },
  { l: 'C', w: 'Combine', ideas: ['Food + community', 'Home-country meals', 'Know who made your meal'] },
  { l: 'A', w: 'Adapt', ideas: ['Airbnb-style', 'Direct cook ↔ eater connection'] },
  { l: 'M', w: 'Modify', ideas: ['Evening pre-orders', 'Tracked, tailored dietary meals'] },
  { l: 'P', w: 'Put to other use', ideas: ['Home kitchens', 'Side income for student cooks'] },
  { l: 'E', w: 'Eliminate', ideas: ['Restaurant markups', 'High food costs'] },
  { l: 'R', w: 'Reverse', ideas: ['Order first, cook later', 'Made-to-order, not the same menu every day'] }
];

export const IDEA = {
  name: 'Homemade Breakfast P2P Platform',
  tagline: 'Fresh homemade breakfast from local cooks. Order the night before, pick it up on your way.',
  steps: [
    { icon: '📱', t: 'Browse', d: 'Daily menus and cook profiles' },
    { icon: '🛒', t: 'Order', d: 'Choose a meal and a pickup or delivery time' },
    { icon: '🍱', t: 'Pick up', d: 'Fresh food, ready on your way' }
  ]
};

export const SOLVE = [
  { icon: '⏰', pain: 'No time to cook or shop', fix: 'Order the night before. No cooking, no shopping.' },
  { icon: '💶', pain: 'Lives on €800–1,500 a month', fix: 'Peer-to-peer prices, cheaper than cafés and delivery apps.' },
  { icon: '🏠', pain: 'Wants healthy food that feels homemade', fix: 'Rotating daily menus, cooked at home.' },
  { icon: '🔒', pain: 'Worries about food from strangers', fix: 'Ratings, ingredient lists and allergen info.' }
];

// "Prototype feedback: assumption testing"
export const FEEDBACK = {
  assumption: 'We tested whether our safety, transparency and trust measures address customers’ key concerns and increase their willingness to buy homemade food from strangers.',
  cols: [
    { icon: '🧼', t: 'Hygiene', d: 'Sealed, eco-friendly box liked by customers', value: 82, s: 'say hygiene is most important' },
    { icon: '🔍', t: 'Transparency', d: 'Customers want ingredients, cook name and kitchen photo', value: 74, s: 'want an ingredient label' },
    { icon: '🤝', t: 'Trust', d: 'Ratings, reviews and verified cooks increase confidence', value: 68, s: 'would order from a verified cook' }
  ],
  dev: ['Tamper-proof seal + hygiene checklist added', 'QR code on box: cook profile + ingredients', 'Verified cook badge + customer reviews'],
  src: 'Based on our questionnaire'
};

export const FUTURE = {
  pillars: [
    { icon: '🧼', t: 'Hygiene standards' },
    { icon: '🔍', t: 'Food transparency' },
    { icon: '🤝', t: 'Customer trust' }
  ],
  message: 'Trust is our competitive advantage.',
  sub: 'We aim to make homemade food safer, more transparent and more trustworthy.'
};

// Prototype screenshots: put files in static/prototype/ and list them here, e.g. ['prototype/1.png']
export const PROTOTYPE_SCREENS = [];

export const REFERENCES = [
  'Deutsches Zentrum für Hochschul- und Wissenschaftsforschung (DZHW). (2023, May 24). Ergebnisse der "Studierendenbefragung in Deutschland" vorgestellt [Press release]. https://www.dzhw.eu/services/material/pressemitteilungen/2023_05_24_pm_sid.pdf (Accessed: 23 November 2026).',
  "Pengpid, S. and Peltzer, K. (2020) 'Skipping breakfast and its association with health risk behaviour and mental health among university students in 28 countries', Diabetes, Metabolic Syndrome and Obesity: Targets and Therapy, 13, pp. 2889–2897. Available at: https://doi.org/10.2147/DMSO.S241670 (Accessed: 24 November 2026).",
  'YouGov & Deutsche Presse-Agentur (dpa). (2023, March). Umfrage zu Frühstücksgewohnheiten in Deutschland [Representative survey]. Reported in: Wacker, T. W.-H. (2023, March 8). Umfrage: Wie frühstückt Deutschland? hogapage.de. https://www.hogapage.de/nachrichten/food/ernaehrung/umfrage-wie-fruehstueckt-deutschland/ (Accessed 23 November 2026).',
  "Zhang, H., Zhang, S., Liu, Y., Wang, X. and Hu, J. (2025) 'The association between skipping breakfast and cardiovascular disease: a meta analysis', Frontiers in Cardiovascular Medicine, 12, 1565806. Available at: https://doi.org/10.3389/fcvm.2025.1565806 (Accessed: 24 November 2026)."
];

// Prototype: the tiffin box from the sketch
export const BOX = {
  name: 'Homemade Breakfast & Tiffin box',
  dims: '18 × 10 × 6 cm',
  features: [
    { icon: '🌿', t: 'Eco-friendly packaging' },
    { icon: '👜', t: 'Easy-to-carry handle' },
    { icon: '🛡️', t: 'Secure closure' },
    { icon: '♻️', t: 'Recyclable material' }
  ],
  labels: 'Front labels: Veg · Non-veg · Halal · Nuts · Prep date',
  inside: [
    { icon: '♨️', t: 'Hot food' },
    { icon: '❄️', t: 'Cold food' },
    { icon: '🥣', t: 'Sauces' }
  ],
  slogan: 'Fresh. Healthy. Convenient.'
};

// The app (live at /app/ — scan the QR code). All data is made up.
export const APP_URL = 'https://trifazor.github.io/sem3_innovation_management/app/';
export const APP = {
  name: 'Tiffin',
  user: 'Sarah',
  // x/y = position on the stylised campus map (0–100)
  meals: [
    { id: 1, icon: '🥞', name: 'Fluffy pancakes', cook: 'Aisha', since: 2024, rating: 4.9, reviews: 128, price: 3.5, tags: ['Veg'], allergens: 'gluten, milk, egg', kcal: 520, distance: '400 m', x: 30, y: 34, desc: 'Three thick pancakes with berries and maple syrup, packed warm.' },
    { id: 2, icon: '🫓', name: 'Aloo paratha + raita', cook: 'Ravi', since: 2023, rating: 4.8, reviews: 96, price: 3.0, tags: ['Veg', 'Halal'], allergens: 'gluten, milk', kcal: 610, distance: '650 m', x: 72, y: 26, desc: 'Potato-stuffed flatbread with cooling mint raita, just like home.' },
    { id: 3, icon: '🥣', name: 'Overnight oats', cook: 'Lena', since: 2025, rating: 4.7, reviews: 54, price: 2.8, tags: ['Veg'], allergens: 'oats, nuts', kcal: 380, distance: '300 m', x: 36, y: 78, desc: 'Oats soaked in oat milk with banana, chia and roasted almonds.' },
    { id: 4, icon: '🍳', name: 'Shakshuka & bread', cook: 'Omar', since: 2024, rating: 4.9, reviews: 141, price: 3.8, tags: ['Halal'], allergens: 'gluten, egg', kcal: 560, distance: '900 m', x: 80, y: 70, desc: 'Eggs poached in spiced tomato sauce, with fresh bread to dip.' },
    { id: 5, icon: '🍙', name: 'Onigiri breakfast set', cook: 'Yuki', since: 2025, rating: 4.8, reviews: 37, price: 3.4, tags: ['Halal'], allergens: 'soy, sesame, fish', kcal: 450, distance: '750 m', x: 18, y: 72, desc: 'Two salmon onigiri, tamagoyaki and pickled cucumber.' },
    { id: 6, icon: '🥙', name: 'Menemen wrap', cook: 'Elif', since: 2023, rating: 4.6, reviews: 88, price: 3.2, tags: ['Veg', 'Halal'], allergens: 'gluten, egg, milk', kcal: 540, distance: '500 m', x: 60, y: 36, desc: 'Turkish scrambled eggs with peppers and feta in a warm lavash.' }
  ],
  slots: ['07:15', '07:30', '07:45', '08:00', '08:15'],
  pickup: 'Campus gate, Hochschule Rhein-Waal',
  campus: { x: 50, y: 52 },
  past: [
    { id: 9001, meal: 2, date: 'Mon, 1 Dec', slot: '07:30', rated: 5 },
    { id: 9002, meal: 1, date: 'Fri, 28 Nov', slot: '07:45', rated: 5 },
    { id: 9003, meal: 4, date: 'Wed, 26 Nov', slot: '08:00', rated: 4 },
    { id: 9004, meal: 3, date: 'Mon, 24 Nov', slot: '07:15', rated: 0 }
  ]
};
