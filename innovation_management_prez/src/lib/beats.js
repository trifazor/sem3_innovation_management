// ─────────────────────────────────────────────────────────────
//  THE STORYBOARD AS CODE: ~10 min, split by presenter.
//  Follows the professor's Double Diamond:
//    Understand → Define | Ideate → Prototype → Test
//  Each slide is a *delta* on top of the previous one (`clear: true` = fresh scene).
//  Things inside a slide are timed with `delay` (seconds), so slides stay alive
//  without needing extra clicks.
//
//  actors{id:{x,y,depth,s,pose,face,rot,o,hop,shake,delay,speed,from}}
//  props{id:{type,char,text,src,size,x,y,depth,z,s,o,from,bob,spin,shake,life,delay,open,openAt}|null}
//  fx{rain,storm,ideas(true|'problems'),zzz:[ids],confetti(true|delaySeconds),strike:id}
//  ui{hud:{at,level,by},mood,panel}
// ─────────────────────────────────────────────────────────────
import { GROUND } from './engine/actor.js';
import { MAP_NODES } from './engine/map.js';
import { TEAM_IDS, KEYS } from './content.js';

const S = TEAM_IDS;
const G = GROUND;

const C = {
  night: '#1b1f3b', deep: '#0d1026', forest: '#16382a', tower: '#2b2150',
  storm: '#1f2a36', sunrise: '#f59f62', morning: '#ffe3b3', map: '#1d2b53', studio: '#f1ece2', test: '#e7f5ff'
};

// `at` = node on the Double Diamond (0 Understand … 4 Test)
export const SECTIONS = {
  intro: { by: 'Endri', title: 'Introduction' },
  understand: { by: 'Ansh', title: 'Market research', at: 0, level: '1 · UNDERSTAND' },
  define: { by: 'Iaroslav', title: 'Persona & HMW', at: 1, level: '2 · DEFINE' },
  ideate: { by: 'Ashal', title: 'Idea generation', at: 2, level: '3 · IDEATE' },
  ideate2: { by: 'Mysha', title: '6-3-5 method', at: 2, level: '3 · IDEATE' },
  prototype: { by: 'Mysha', title: 'Our idea & prototype', at: 3, level: '4 · PROTOTYPE' },
  test: { by: 'Arham', title: 'Testing & future', at: 4, level: '5 · TEST' },
  outro: { by: 'Arham', title: 'Thank you' }
};
const hud = (sec, extra = {}) => ({ at: SECTIONS[sec].at ?? null, level: SECTIONS[sec].level ?? SECTIONS[sec].title.toUpperCase(), by: SECTIONS[sec].by, ...extra });

function lineup(pose = 'stand', o = {}) {
  const { x0 = -6.25, dx = 2.5, y = G, s = 0.75, depth = 0, extra = {}, only = S } = o;
  return Object.fromEntries(only.map((id, i) => [id, { x: x0 + i * dx, y, s, depth, pose: typeof pose === 'function' ? pose(i) : pose, rot: 0, o: 1, hop: false, shake: false, face: undefined, delay: 0, ...(extra[id] ?? {}) }]));
}
/** the presenter steps forward (closer to the camera) */
const presenter = (id, x = -7, pose = 'present') => ({ [id]: { x, y: G, depth: 2.2, s: 0.75, pose, rot: 0, o: 1, hop: false, shake: false, face: undefined, delay: 0 } });

// bedroom
const BEDS = [-7.35, -4.4, -1.47, 1.47, 4.4, 7.35];
const BED_TOP = G + 0.72;
const BED_COLS = ['#5c7cfa', '#f06595', '#51cf66', '#ff922b', '#845ef7', '#fcc419'];
const beds = () => Object.fromEntries(BEDS.map((x, i) => [`bed${i}`, { type: 'bed', color: BED_COLS[i], x, y: G, depth: 0 }]));
const sleeping = () => Object.fromEntries(S.map((id, i) => [id, { x: BEDS[i] + 1.05, y: BED_TOP, depth: 0.1, s: 0.6, rot: Math.PI / 2, pose: 'sleep', hop: false, shake: false }]));

// world map
const MAP_Y = 0.9;
const node = (i, dx = 0) => ({ x: MAP_NODES[i][0] + dx, y: MAP_NODES[i][1] + MAP_Y });
const tinyTeam = (i, pose = 'stand', extra = {}) =>
  Object.fromEntries(S.map((id, k) => [id, { ...node(i, (k - 2.5) * 0.22), depth: 0.3, s: 0.17, pose, rot: 0, speed: 3, snap: true, hop: false, shake: false, ...extra }]));

// npc crowd
const NPCS = Array.from({ length: 10 }, (_, i) => `npc${i}`);
const crowd = (fn = () => ({})) => Object.fromEntries(NPCS.map((id, i) => [id, { x: -2.4 + i * 1.05, y: G, depth: -1.5, s: 0.62, pose: 'stand', ...fn(i) }]));
const npcHead = (i) => ({ x: -2.4 + i * 1.05, y: G + 2.75, depth: -1.4 });

// brainstorm ring (back row further away = real depth)
const RING = [[-5.2, 0.6], [-3.1, -1.2], [-1.0, -2.2], [1.0, -2.2], [3.1, -1.2], [5.2, 0.6]];
const ring = (pose = 'think', extra = {}) =>
  Object.fromEntries(S.map((id, i) => [id, { x: RING[i][0], y: G, depth: RING[i][1], s: 0.72, pose, rot: 0, hop: false, shake: false, face: undefined, delay: 0, ...(extra[id] ?? {}) }]));

const scenery = {
  moon: { moon: { char: '🌙', size: 2.2, x: 9, y: 5.5, depth: -14, bob: 0.08 } },
  forest: Object.fromEntries([-10, -6.6, -3.2, 0.4, 3.6, 7, 10.5, -8, 1.8, 8.6].map((x, i) => [`tree${i}`, {
    char: i % 3 ? '🌲' : '🌳', size: 2.6 + (i % 2) * 0.8, x, y: G + 1.3 + (i % 2) * 0.4, depth: i > 6 ? -9 : -4 - (i % 3) * 1.5, o: 0.95
  }])),
  stars: Object.fromEntries([[-9, 5], [-4, 6], [3.2, 5.6], [8, 4.6], [0.5, 6.4], [-6.5, 3.6]].map(([x, y], i) => [`star${i}`, { type: 'text', text: '✦', size: 0.5, x, y, depth: -10, color: '#ffe066', bob: 0.05 }])),
  mountains: Object.fromEntries([-8, -2, 5, 11].map((x, i) => [`mtn${i}`, { char: '⛰️', size: 5 + (i % 2) * 1.5, x, y: G + 2.3, depth: -12 - (i % 2) * 4, o: 0.8 }])),
  city: Object.fromEntries([[-9, '🏘️', -6], [-4, '🏠', -3.5], [6, '🏡', -4], [10, '🏘️', -8], [1.5, '🏢', -11]].map(([x, ch, d], i) => [`house${i}`, { char: ch, size: 2.6, x, y: G + 1.25, depth: d }]))
};


const beats = [];
const B = (b) => beats.push(b);
const MAP = (extra = {}) => ({ map: { type: 'map', x: 0, y: MAP_Y, depth: 0, at: null, ...extra } });

// ═════════════════════ INTRODUCTION · Endri ═════════════════════
B({
  id: 'title', section: 'intro', clear: true, bg: C.night, ground: '#151938',
  actors: lineup('stand'),
  props: { ...scenery.moon, ...scenery.stars },
  ui: { hud: null, mood: null, panel: { type: 'title' } }
});
// "We were charged with the task of innovating the morning routine…"
B({
  id: 'brief', section: 'intro',
  actors: { ...lineup((i) => (i % 2 ? 'think' : 'stand'), { x0: -3.5, dx: 2.2, depth: -1, only: S.filter((id) => id !== 'endri') }), ...presenter('endri', -7) },
  ui: { hud: hud('intro'), panel: { type: 'quest' } }
});
// "…naturally we procrastinate. Lucky us: our procrastination was research."
B({
  id: 'sleep', section: 'intro', clear: true, bg: C.deep, ground: '#121433',
  actors: sleeping(),
  props: {
    ...beds(), ...scenery.moon, ...scenery.stars,
    ...Object.fromEntries(['☕', '🥐', '📱', '🍳', '⏰', '🧇'].flatMap((ch, i) => [
      [`dream${i}`, { char: '💭', size: 1.5, x: BEDS[i] - 0.4, y: G + 2.7, depth: 0.2, bob: 0.1, delay: 0.6 + i * 0.25 }],
      [`dreamI${i}`, { char: ch, size: 0.55, x: BEDS[i] - 0.3, y: G + 2.82, depth: 0.22, bob: 0.1, delay: 0.7 + i * 0.25 }]
    ]))
  },
  fx: { zzz: S },
  ui: { panel: { type: 'caption', text: 'Step 1: procrastinate 😴', sub: '…which, luckily, counted as research 📚', subDelay: 2.5 } }
});
B({
  id: 'alarm', section: 'intro',
  actors: {
    ...Object.fromEntries(S.map((id, i) => [id, { x: BEDS[i] - 0.2, y: BED_TOP - 0.1, s: 0.6, rot: 0, pose: 'shock', hop: true }])),
    ansh: { x: BEDS[4] + 1.6, y: G + 0.12, depth: 1, s: 0.6, rot: -Math.PI / 2, pose: 'shock', hop: false }
  },
  props: {
    ...Object.fromEntries([0, 1, 2, 3, 4, 5].flatMap((i) => [[`dream${i}`, null], [`dreamI${i}`, null]])),
    clock: { char: '⏰', size: 2.2, x: 0, y: 2.4, depth: 1, shake: true },
    time: { type: 'text', text: '08:47', size: 0.9, x: 0, y: 0.85, depth: 1, color: '#ff6b6b', font: '"Press Start 2P", monospace', weight: 400 }
  },
  fx: { zzz: [] }, flash: 0.5, ui: { panel: null }
});
// "We overestimated ourselves and ignored the boundaries of the diamond…
//  focused on a solution way too soon… and wanted to monetize it. Greedy."
B({
  id: 'rush', section: 'intro', clear: true, bg: C.map, ground: '#18244a',
  actors: tinyTeam(4, 'run', { speed: 7, delay: 2.2 }),
  props: {
    ...MAP(), ...scenery.stars,
    skip: { type: 'text', text: '⏩ SKIP!', size: 0.38, x: -1.3, y: MAP_Y + 1.1, depth: 0.5, color: '#ff8787', font: '"Press Start 2P", monospace', weight: 400, delay: 3, bob: 0.06 },
    ...Object.fromEntries([[5.6, 0.9], [6.4, 1.5], [4.9, 1.6], [6.9, 0.5]].map(([x, y], i) => [`coin${i}`, { char: i % 2 ? '💰' : '💸', size: 0.7, x, y: MAP_Y + y, depth: 0.6, bob: 0.1, delay: 6.5 + i * 0.3 }])),
    greedy: { type: 'text', text: 'GREEDY.', size: 0.5, x: 6, y: MAP_Y + 2.3, depth: 0.7, color: '#ffd43b', font: '"Press Start 2P", monospace', weight: 400, delay: 8, shake: true }
  },
  ui: { hud: hud('intro'), panel: { type: 'mistakes', delays: [2.5, 5, 7.5] } }
});
// "…before it was too late we took a step back and started from the beginning."
B({
  id: 'back', section: 'intro',
  actors: Object.fromEntries(S.map((id, k) => [id, { ...node(0, (k - 2.5) * 0.22), pose: 'run', speed: 4, delay: 0.4, snap: false }])),
  props: {
    skip: null, greedy: null, coin0: null, coin1: null, coin2: null, coin3: null,
    rewind: { type: 'text', text: '⏪ STEP BACK', size: 0.42, x: -4.2, y: MAP_Y - 2.75, depth: 0.6, color: '#ffffff', font: '"Press Start 2P", monospace', weight: 400, bob: 0.05 },
    map: { at: 0 }
  },
  ui: { panel: { type: 'caption', pos: 'bottom', text: 'Back to the start.', sub: 'Understand the problem first.', subDelay: 2.5 } }
});
// "…shouting random problems we have…"
B({
  id: 'shout', section: 'intro', clear: true, bg: '#2a1f3b', ground: '#3a2d55',
  actors: lineup((i) => ['shock', 'raise', 'shock', 'raise', 'shock', 'raise'][i]),
  props: { ...scenery.stars, ...Object.fromEntries(S.map((_, i) => [`mega${i}`, { char: '📢', size: 0.6, x: -6.25 + i * 2.5 + 0.6, y: G + 2.9, depth: 0.2, shake: true, delay: i * 0.2 }])) },
  fx: { ideas: 'problems' },
  ui: { panel: { type: 'caption', text: 'What annoys us every morning?' } }
});
// "…understanding that the morning routine is a timeline, not an isolated event…"
B({
  id: 'timeline', section: 'intro', clear: true, bg: C.night, ground: '#151938',
  actors: { ...lineup('think', { x0: -3, dx: 1.25, s: 0.6, depth: -2.5, only: S.filter((id) => id !== 'endri') }), ...presenter('endri', -7.2, 'present') },
  props: { ...scenery.stars, ...scenery.moon },
  fx: { ideas: false },
  ui: { panel: { type: 'timeline' } }
});
// "…and chose one key problem. Nutrition. And boy, did we focus."
B({
  id: 'focus', section: 'intro', clear: true, bg: '#11132a', ground: '#151938', cam: { x: 0, y: -0.6, zoom: 1.45 },
  actors: ring('think', Object.fromEntries(S.map((id) => [id, { pose: 'point' }]))),
  props: {
    pan: { char: '🍳', size: 2.6, x: 0, y: G + 2.3, depth: -0.6, bob: 0.08, delay: 0.3 },
    lens: { char: '🔍', size: 2.2, x: 1.4, y: G + 3.6, depth: 0.2, rot: -0.3, bob: 0.12, delay: 1.2 }
  },
  ui: { panel: { type: 'caption', big: true, text: 'NUTRITION', sub: 'And boy, did we focus.', subDelay: 2 } }
});

// ═════════════════════ 1 · UNDERSTAND · Ansh ═════════════════════
const CHESTS = [-4.5, -1, 2.5, 6];
B({
  id: 'understand', section: 'understand', clear: true, cam: null, bg: C.forest, ground: '#1d4a30',
  actors: { ...lineup('stand', { x0: -3, dx: 1.1, s: 0.62, depth: -2.5 }), ...presenter('ansh', -7) },
  props: { ...scenery.forest },
  ui: { hud: hud('understand'), panel: { type: 'level', n: 1, name: 'Understand', sub: 'Market research · who skips breakfast, and why?' } }
});
B({
  id: 'stats', section: 'understand',
  actors: Object.fromEntries(S.filter((id) => id !== 'ansh').map((id, k) => [id, { x: CHESTS[k % 4] - 0.9 + (k > 3 ? 1.8 : 0), depth: -0.5, pose: 'cheer', delay: 0.2 }])),
  props: Object.fromEntries(CHESTS.flatMap((x, i) => [
    [`chest${i}`, { char: '🎁', size: 1.1, x, y: G + 0.6, depth: 0, life: 0.4 + i * 0.9 }],
    [`open${i}`, { char: '✨📊', size: 1.0, x, y: G + 0.7, depth: 0, bob: 0.06, delay: 0.5 + i * 0.9 }]
  ])),
  ui: { panel: { type: 'stats', step: 0.9 } }
});
B({
  id: 'survey', section: 'understand', clear: true,
  actors: { ...presenter('ansh', -7.4), ...lineup('hold', { x0: -5.6, dx: 0.6, s: 0.55, depth: -1, extra: { ansh: { o: 0 } } }), ansh: presenter('ansh', -7.4).ansh, ...crowd() },
  props: { ...scenery.forest, ...Object.fromEntries([1, 4, 7].map((i) => [`bub${i}`, { char: '💬', size: 0.8, ...npcHead(i), y: npcHead(i).y + 0.3, bob: 0.1, delay: 0.5 + i * 0.15 }])) },
  ui: { panel: { type: 'survey' } }
});
B({
  id: 'findings', section: 'understand',
  actors: crowd((i) => ({ pose: [0, 2, 3, 5, 6, 8].includes(i) ? 'raise' : i < 5 ? 'sad' : 'stand', delay: 0 })),
  props: {
    bub1: null, bub4: null, bub7: null,
    ...Object.fromEntries([0, 1, 2, 4, 5, 7, 9].map((i, k) => [`miss${i}`, { char: '💭🍲', size: 0.65, ...npcHead(i), y: npcHead(i).y + 0.45, bob: 0.08, delay: 2.4 + k * 0.12 }]))
  },
  ui: { panel: { type: 'findings', step: 1.1 } }
});

// ═════════════════════ 2 · DEFINE · Iaroslav ═════════════════════
B({
  id: 'define', section: 'define', clear: true, bg: C.tower, ground: '#3a2d66',
  actors: { ...lineup('stand', { x0: -3, dx: 1.1, s: 0.6, depth: -3 }), ...presenter('iaroslav', -7) },
  props: {
    ...scenery.stars,
    lens: { char: '🔍', size: 3, x: 2, y: -0.6, depth: 0.5, rot: -0.2, bob: 0.1 },
    ...Object.fromEntries(['📊', '⏰', '🍲', '✋', '📊', '😐', '📊', '💬'].map((ch, i) => [`fly${i}`, {
      char: ch, size: 0.6, from: { x: -2 + (i % 4) * 2.2, y: 3.6 - Math.floor(i / 4) }, x: 1.7, y: -0.3, depth: 0.6, life: 1.2, speed: 2.5, delay: 0.4 + i * 0.2
    }]))
  },
  ui: { hud: hud('define'), panel: { type: 'level', n: 2, name: 'Define', sub: 'From data to one real person' } }
});
B({
  id: 'sarah', section: 'define',
  props: { lens: { x: 6.5, y: 2.6, s: 0.45, o: 0.5 } },
  actors: { sarah: { x: 2, y: G, depth: 0.5, s: 0.85, pose: 'wave', face: 'neutral', snap: true } },
  ui: { panel: { type: 'persona' }, mood: 35 }
});
const OB = [-3.5, 0.5, 4.5];
B({
  id: 'journey', section: 'define', clear: true, bg: C.tower,
  actors: { sarah: { x: 6.5, y: G, depth: 0.5, s: 0.8, pose: 'sad', face: 'sad', speed: 1.5, delay: 0.3 }, ...presenter('iaroslav', -7.4, 'pointL') },
  props: {
    ...scenery.stars,
    ob0: { char: '⏰', size: 1.2, x: OB[0], y: G + 2.6, depth: 0.4, shake: true, delay: 0.2 },
    ob1: { char: '☕💸', size: 1.1, x: OB[1], y: G + 2.6, depth: 0.4, delay: 2.8 },
    ob2: { char: '🥨😤', size: 1.1, x: OB[2], y: G + 2.6, depth: 0.4, delay: 5.4 }
  },
  ui: { panel: { type: 'journey', mode: 'bad', delays: [0.2, 2.8, 5.4] }, mood: 8 }
});
B({
  id: 'trust', section: 'define', clear: true,
  actors: {
    ...presenter('iaroslav', -7.4),
    sarah: { x: -2.5, y: G, depth: 0.5, s: 0.8, pose: 'back', face: 'scared', speed: 2 },
    cook: { x: 3, y: G, depth: 0.2, s: 0.75, pose: 'offer' }
  },
  props: {
    ...scenery.stars,
    stew: { char: '🍲', size: 0.8, x: 2.0, y: G + 1.75, depth: 0.3, bob: 0.05 },
    qm: { char: '❓', size: 0.7, x: 3.3, y: G + 3.3, depth: 0.3, bob: 0.1, delay: 0.8 },
    lock: { char: '🔒', size: 0.9, x: 0.2, y: G + 3.0, depth: 0.6, shake: true, delay: 1.4 }
  },
  ui: { panel: { type: 'trust' } }
});
const KEYPOS = [[-5.2, -0.4], [-3.4, -1.6], [5.8, -1.6], [7.6, -0.4]];
B({
  id: 'door', section: 'define', clear: true, bg: C.tower, ground: '#3a2d66',
  actors: { ...presenter('iaroslav', -7, 'present'), sarah: { x: -3.2, y: G, depth: 0.6, s: 0.7, pose: 'think', face: 'thinking' } },
  props: { ...scenery.stars, door: { type: 'door', x: 1.2, y: G, depth: -0.5 } },
  ui: { panel: { type: 'hmw', keys: false }, mood: 15 }
});
B({
  id: 'keys', section: 'define',
  props: {
    door: { open: true, openAt: 3.2 },
    ...Object.fromEntries(KEYS.map((k, i) => [`key${i}`, {
      type: 'text', text: `🔑 ${k}`, size: 0.5, x: KEYPOS[i][0] + 1.2 - (i > 1 ? 2.4 : 0), y: KEYPOS[i][1], depth: 1, bg: '#fff3bf', color: '#212529', px: 70, bob: 0.08,
      from: { x: 1.2, y: -1 }, delay: 0.3 + i * 0.4, life: 3.2
    }]))
  },
  actors: { sarah: { x: 1.2, depth: -0.8, pose: 'cheer', face: 'happy', delay: 3.6, speed: 2 }, iaroslav: { pose: 'cheer' } },
  ui: { panel: { type: 'hmw', keys: true }, mood: 30 }
});

// ═════════════════════ 3 · IDEATE · Ashal, then Mysha ═════════════════════
// "After defining our problem statement, we moved on to idea generation."
B({
  id: 'ideate', section: 'ideate', clear: true, bg: C.storm, ground: '#2b3a48',
  actors: { ...ring('think', { ashal: { x: -7.2, depth: 2.2, pose: 'present' } }) },
  props: { ...scenery.mountains },
  ui: { hud: hud('ideate'), panel: { type: 'level', n: 3, name: 'Ideate', sub: 'Idea generation · going wide again' }, mood: null }
});
// "We first brainstormed different ideas related to breakfast and student life."
B({
  id: 'storm', section: 'ideate', bg: '#121a22',
  actors: ring('shock'),
  props: {
    ...Object.fromEntries(S.map((id, i) => [`brain${i}`, {
      char: '🧠', size: 0.8, from: { x: RING[i][0], y: G + 2.9 }, x: -1.5 + i * 0.6, y: 3.6, depth: RING[i][1], speed: 1.2, life: 2.2
    }])),
    cloud0: { char: '🌩️', size: 2.8, x: -4.5, y: 3.6, depth: -1, bob: 0.1, delay: 1.6 },
    cloud1: { char: '⛈️', size: 3.2, x: 0, y: 3.9, depth: -1, bob: 0.1, delay: 1.8 },
    cloud2: { char: '🌩️', size: 2.8, x: 4.5, y: 3.6, depth: -1, bob: 0.1, delay: 2.0 }
  },
  fx: { rain: true, storm: true, ideas: true },
  ui: { panel: null }, flash: 0.4
});
B({
  id: 'aha', section: 'ideate',
  actors: { ...ring('think'), arham: { pose: 'shock', face: 'surprised', shake: true } },
  props: { zap: { char: '💡', size: 1.0, x: RING[2][0] + 0.8, y: G + 3.4, depth: RING[2][1] + 0.1, bob: 0.1, delay: 0.6 } },
  fx: { strike: 'arham' }
});
// "…using 6-3-5 we built on each other's ideas… pre-order → homemade breakfast platform."
B({
  id: 'chain', section: 'ideate', bg: C.storm,
  actors: ring('hold'),
  props: { zap: null, cloud0: { o: 0.3 }, cloud1: { o: 0.3 }, cloud2: { o: 0.3 } },
  fx: { rain: false, storm: false, ideas: false },
  ui: { panel: { type: 'chain', step: 0.8 } }
});
// "We used Uber Eats and Lieferando as our starting point… SCAMPER."
B({
  id: 'scamper', section: 'ideate', clear: true, bg: C.storm, ground: '#2b3a48',
  actors: { ...lineup('hold', { x0: -4.6, dx: 0.85, s: 0.58, depth: -1.5, extra: { ashal: { o: 0 } } }), ...presenter('ashal', -7.4) },
  props: {
    ...scenery.mountains,
    bench: { char: '🛠️', size: 0.8, x: 2.2, y: G + 0.5, depth: 0 },
    scooter: { char: '🛵', size: 2, x: 2.2, y: G + 1.9, depth: 0, shake: true, life: 5.3 },
    platform: { char: '🏡🍱', size: 2, x: 2.2, y: G + 1.9, depth: 0, bob: 0.05, delay: 5.5 }
  },
  ui: { panel: { type: 'scamper', step: 0.7 } }
});
// Mysha: the 6-3-5 method in detail
B({
  id: '635', section: 'ideate2', clear: true, bg: C.storm, ground: '#2b3a48',
  actors: { ...ring('think', { mysha: { x: -7.2, depth: 2.2, pose: 'present' } }) },
  props: {
    ...scenery.mountains,
    ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`sheet${i}`, { char: '📝', size: 0.6, x: RING[i][0] + 0.5, y: G + 1.6, depth: RING[i][1] + 0.2, from: { x: RING[(i + 5) % 6][0], y: G + 1.6 }, speed: 2, delay: 1 + i * 0.2, bob: 0.04 }]))
  },
  ui: { hud: hud('ideate2'), panel: { type: 'm635' } }
});
B({
  id: 'scores', section: 'ideate2',
  actors: ring('stand', Object.fromEntries(S.map((id) => [id, { pose: 'cheer', delay: 0 }]))),
  ui: { panel: { type: 'scores' } }
});

// ═════════════════════ 4 · PROTOTYPE · Mysha ═════════════════════
B({
  id: 'reveal', section: 'prototype', clear: true, bg: C.sunrise, ground: '#d9874a',
  actors: {
    ashal: { x: -1.5, y: G, depth: 0.5, s: 0.72, pose: 'hold', face: 'happy', snap: true },
    cook: { x: 5, y: G, depth: -0.5, s: 0.72, pose: 'offer', delay: 0 }
  },
  props: {
    ...scenery.city,
    sun: { char: '☀️', size: 3, x: 7.5, y: 4.6, depth: -16, from: { x: 7.5, y: -3 }, speed: 1.2, spin: 0.15 },
    phone: { char: '📱', size: 0.7, x: -1.75, y: G + 1.25, depth: 0.6, life: 2.6 },
    tick: { char: '✅', size: 0.6, x: -1.0, y: G + 3.0, depth: 0.6, delay: 1.5, life: 1.6 },
    box: { char: '🍱', size: 0.75, from: { x: 4.2, y: G + 1.6 }, x: -1.5, y: G + 1.3, depth: 0.6, delay: 3.4, speed: 2 }
  },
  ui: { hud: hud('prototype'), panel: { type: 'reveal' }, mood: null },
  flash: 0.4
});
const RX = [-5, -1.5, 2, 5.5];
B({
  id: 'solves', section: 'prototype', clear: true,
  actors: { sarah: { x: 6.5, y: G, depth: 0.5, s: 0.8, pose: 'run', face: 'happy', speed: 1.6, delay: 0.3, snap: true } },
  props: {
    ...scenery.city, sun: { char: '☀️', size: 3, x: 7.5, y: 4.6, depth: -16, spin: 0.15 },
    ...Object.fromEntries(['⏰✅', '💶✅', '🏠✅', '🔓✅'].map((ch, k) => [`ok${k}`, { char: ch, size: 0.95, x: RX[k], y: G + 3.0, depth: 0.4, bob: 0.08, delay: 0.4 + k * 1.6 }]))
  },
  fx: { confetti: 7 },
  ui: { panel: { type: 'journey', mode: 'good', delays: [0.4, 2.0, 3.6, 5.2] }, mood: 100 }
});
B({
  id: 'prototype', section: 'prototype', clear: true, bg: C.studio, ground: '#d8cfbd',
  props: {
    sketch: { type: 'image', src: 'prototype/tiffin_sketch.jpg', size: 3.6, x: -4.6, y: 0.1, depth: -1, rot: 0.05, bob: 0.05 },
    tiffin: { type: 'tiffin', x: 3.4, y: -0.6, depth: 0.5, s: 1.25, spin: 0.5 },
    plant: { char: '🌿', size: 1.2, x: 8, y: G + 0.6, depth: -2 }
  },
  fx: { confetti: false },
  ui: { panel: { type: 'box', open: false }, mood: null }
});
B({
  id: 'tiffin-open', section: 'prototype',
  props: { sketch: { x: -7.5, s: 0.6, o: 0.5 }, tiffin: { x: 1.2, y: -0.9, s: 1.7, spin: 0, ry: -0.35, rx: 0.55, open: true } },
  ui: { panel: { type: 'box', open: true } }
});
B({
  id: 'app', section: 'prototype', clear: true, bg: C.sunrise, ground: '#d9874a',
  actors: { sarah: { x: 6.2, y: G, depth: 0.5, s: 0.8, pose: 'hold', face: 'happy' } },
  props: { ...scenery.city, sun: { char: '☀️', size: 3, x: 7.5, y: 4.6, depth: -16, spin: 0.15 }, sphone: { char: '📱', size: 0.6, x: 5.95, y: G + 1.35, depth: 0.6 } },
  ui: { panel: { type: 'app' } }
});

// ═════════════════════ 5 · TEST · Arham ═════════════════════
B({
  id: 'test', section: 'test', clear: true, bg: C.test, ground: '#c5d8e6',
  actors: { ...lineup('hold', { x0: -4.6, dx: 0.85, s: 0.55, depth: -2, extra: { arham: { o: 0 } } }), ...presenter('arham', -7.4) },
  props: {
    tiffin: { type: 'tiffin', x: 6.4, y: -2.6, depth: 0.3, s: 0.8, spin: 0.4 },
    clip: { char: '📋', size: 1, x: 3.6, y: G + 0.6, depth: 0.2, bob: 0.05 }
  },
  ui: { hud: hud('test'), panel: { type: 'feedback' } }
});
// "Now, let's talk about our future development."
B({
  id: 'future', section: 'test', clear: true, bg: C.sunrise, ground: '#d9874a',
  actors: { ...lineup('stand', { depth: -0.5 }), sarah: { x: 0, y: G, depth: 1.2, s: 0.75, pose: 'cheer', face: 'happy' } },
  props: { ...scenery.city, sun: { char: '☀️', size: 3, x: 7.5, y: 4.6, depth: -16, spin: 0.15 } },
  ui: { panel: { type: 'future' }, mood: null }
});
B({
  id: 'recap', section: 'outro', clear: true, bg: C.map, ground: '#18244a',
  actors: { ...tinyTeam(4, 'cheer', { hop: true }), sarah: { ...node(4, 0.9), depth: 0.3, s: 0.2, snap: true, pose: 'cheer', face: 'happy', hop: true } },
  props: { ...MAP({ at: 4, recap: true, draw: false }), ...scenery.stars },
  ui: { hud: null, panel: null }
});
B({
  id: 'thanks', section: 'outro', clear: true, bg: C.night, ground: '#151938',
  actors: lineup((i) => (i % 2 ? 'dance' : 'cheer'), { extra: { arham: { hop: true }, mysha: { hop: true } } }),
  props: { ...scenery.moon, ...scenery.stars },
  fx: { confetti: 0.3 },
  ui: { panel: { type: 'thanks' }, hud: null }
});
B({ id: 'refs', section: 'outro', clear: true, bg: C.night, ui: { panel: { type: 'refs' }, hud: null } });

// ═════════════════════ compute cumulative states ═════════════════════
const BASE = { bg: C.night, ground: '#151938', cam: null, actors: {}, props: {}, fx: {}, ui: { hud: null, mood: null, panel: null } };

function mergeMap(target, delta) {
  for (const [id, v] of Object.entries(delta ?? {})) {
    if (v === null) delete target[id];
    else target[id] = { ...(target[id] ?? {}), ...v };
  }
}

export const STATES = [];
let prev = BASE;
for (const d of beats) {
  const s = {
    ...prev,
    actors: d.clear ? {} : { ...prev.actors },
    props: d.clear ? {} : { ...prev.props },
    fx: d.clear ? {} : { ...prev.fx, strike: null },
    ui: { ...prev.ui }
  };
  mergeMap(s.actors, d.actors);
  mergeMap(s.props, d.props);
  if (d.fx) Object.assign(s.fx, d.fx);
  if (d.ui) Object.assign(s.ui, d.ui);
  for (const k of ['bg', 'ground', 'cam']) if (k in d) s[k] = d[k];
  s.flash = d.flash ?? 0;
  s.id = d.id;
  s.section = d.section;
  STATES.push(s);
  prev = s;
}
