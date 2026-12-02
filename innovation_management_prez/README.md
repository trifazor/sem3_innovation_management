# Rethinking Morning Routines: live presentation

SvelteKit + Three.js (orthographic 2D). The Double Diamond is the world map, and the six of us are stickmen with photo faces.

## Run

```bash
nix develop          # or: direnv allow
pnpm install
pnpm dev             # opens the browser
pnpm build           # static site in ./build (works offline)
```

## Controls

Only forward and backward, like slides (works with presentation clickers):
→ / ↓ / Space / PageDown = next, ← / ↑ / PageUp = previous.

The current slide is stored in the URL (`#23`), so reloading keeps your place.

## Edit

- **Text / numbers:** `src/lib/content.js` (lines marked TODO still need input)
- **Scenes / animation:** `src/lib/beats.js` (each beat is a small delta: who stands where, which props, which effects)
- **Faces:** put `static/faces/<id>.png` (ids: iaroslav, ashal, arham, endri, ansh, mysha). A transparent-background PNG looks best; a placeholder is shown until the photo is there.
- **Prototype screenshots:** put them in `static/prototype/` and list them in `PROTOTYPE_SCREENS` in content.js

## Structure

```
src/lib/engine/   stage.js (renderer, apply state), actor.js (stickman rig + poses),
                  prop.js (emoji/text/bed/door/map props), fx.js (rain, lightning, Zzz, confetti, idea rain),
                  map.js (Double Diamond), textures.js
src/lib/ui/       Hud, Log (dialogue box), Panel (all info cards)
src/lib/beats.js  the storyboard
```

## Sections & presenters (32 slides, ~10 min)

| Slides | Section | Presenter |
|---|---|---|
| 1–9 | Introduction: brief, procrastination = research, rushing to a solution (mistakes), step back, shouting problems, morning timeline, NUTRITION | Endri |
| 10–13 | 1 · Understand: market research, survey, key findings | Ansh |
| 14–19 | 2 · Define: persona, key challenge, HMW | Iaroslav |
| 20–24 | 3 · Ideate: brainstorm, 6-3-5 idea chain, SCAMPER | Ashal |
| 25–26 | 3 · Ideate: 6-3-5 method, concept scores | Mysha |
| 27–31 | 4 · Prototype: our idea, pain points solved, 3D box, live app | Mysha (change in `SECTIONS`) |
| 32–36 | 5 · Test: assumption testing, future development, recap, thank you, references | Arham |

Presenters are set in `SECTIONS` in `src/lib/beats.js`.

## Face sprites

`node scripts/gen-faces.mjs` regenerates `static/faces/<id>_<expression>.svg`
(expressions: neutral, happy, talking, thinking, sleeping, scared, surprised, sad).
Edit hair, colours and glasses per person in the script. A `.png`/`.jpg` with the same name
(for example a cut-out photo saved as `endri_happy.png`) always wins over the generated `.svg`.

## Deploy to GitHub Pages

1. Push the repo (branch `main` or `master`); the workflow lives in `../.github/workflows/deploy.yml`.
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` builds and deploys to `https://<user>.github.io/<repo>/`
   (the workflow sets `BASE_PATH=/<repo>` automatically).
