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
  { id: 'endri', name: 'Endri', short: 'Endri', matr: '', role: 'Idea Smith', color: '#ffa94d' },
  { id: 'ansh', name: 'Ansh', short: 'Ansh', matr: '', role: 'Prototyper', color: '#b197fc' },
  { id: 'mysha', name: 'Mysha', short: 'Mysha', matr: '', role: 'Storyteller', color: '#ffd43b' }
];
export const TEAM_IDS = TEAM.map((t) => t.id);

export const BRIEF = 'Innovate the morning routine.';

export const STATS = [
  { value: 2, suffix: '%', text: 'of 18–24 year olds say they never eat breakfast, but what they eat is often low in quality', src: 'dpa/YouGov (2023)' },
  { value: 63, suffix: '%', text: 'of students in Germany work alongside their studies', src: 'DZHW (2023); DAAD (2025)' },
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
  { big: '5/10', text: 'skip breakfast at least 1–2× per week. Main reason: no time.' },
  { big: '3.4/5', text: 'satisfaction with their current breakfast habits', meter: 3.4 },
  { big: '7/10', text: 'miss home-cooked food' },
  { big: '6/10', text: 'would buy food from a verified home cook' }
];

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
// 1 point each (based on "Why this one?" in the PDF)
export const CRITERIA = ['Fresh', 'Affordable', 'Tastes like home', 'Trusted (verified cooks)', 'Fits a busy 30–60 min morning', 'Easy to start (feasible)'];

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
  name: 'Homemade Breakfast & Tiffin Platform',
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
  "dpa/YouGov (2023) 'Frühstück ist für viele die wichtigste Mahlzeit', dpa report on a YouGov survey, 8 March 2023. Available at: https://www.berliner-zeitung.de/article/325296",
  'Kroher, M., Beuße, M., Isleib, S., Becker, K., Ehrhardt, M.-C., Gerdes, F., Koopmann, J., Schommer, T., Schwabe, U., Steinkühler, J., Völk, D., Peter, F. and Buchholz, S. (2023) Die Studierendenbefragung in Deutschland: 22. Sozialerhebung. Berlin: Bundesministerium für Bildung und Forschung (BMBF) / DZHW.',
  'DAAD and DZHW (2025) Wissenschaft weltoffen 2025: Facts and Figures on the International Nature of Studies and Research in Germany. Bielefeld: wbv Media.',
  "Zhang, H., Zhang, S., Liu, Y., Wang, X. and Hu, J. (2025) 'The association between skipping breakfast and cardiovascular disease: a meta analysis', Frontiers in Cardiovascular Medicine, 12, 1565806. https://doi.org/10.3389/fcvm.2025.1565806",
  "Pengpid, S. and Peltzer, K. (2020) 'Skipping breakfast and its association with health risk behaviour and mental health among university students in 28 countries', Diabetes, Metabolic Syndrome and Obesity: Targets and Therapy, 13, pp. 2889–2897. https://doi.org/10.2147/DMSO.S241670"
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

// Interactive app mock-up (clickable during the presentation)
export const APP = {
  name: 'Tiffin',
  meals: [
    { id: 1, icon: '🥞', name: 'Fluffy pancakes', cook: 'Aisha', rating: 4.9, price: 3.5, tags: ['Veg'], allergens: 'gluten, milk, egg', distance: '400 m' },
    { id: 2, icon: '🫓', name: 'Aloo paratha + raita', cook: 'Ravi', rating: 4.8, price: 3.0, tags: ['Veg', 'Halal'], allergens: 'gluten, milk', distance: '650 m' },
    { id: 3, icon: '🥣', name: 'Overnight oats', cook: 'Lena', rating: 4.7, price: 2.8, tags: ['Veg'], allergens: 'oats, nuts', distance: '300 m' },
    { id: 4, icon: '🍳', name: 'Shakshuka & bread', cook: 'Omar', rating: 4.9, price: 3.8, tags: ['Halal'], allergens: 'gluten, egg', distance: '900 m' }
  ],
  slots: ['07:15', '07:30', '07:45', '08:00'],
  pickup: 'Campus gate, Hochschule Rhein-Waal'
};
