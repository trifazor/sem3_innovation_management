<script>
  import Counter from './Counter.svelte';
  import App from './App.svelte';
  import { asset } from '$app/paths';
  const QR = asset('/qr-app.svg');
  import {
    TITLE, TEAM, BRIEF, STATS, SURVEY, FINDINGS, PERSONA, JOURNEY_BAD, TRUST, HMW, KEYS,
    CHAIN, CONCEPTS, SCORE_MAX, WHY, SCAMPER, IDEA, SOLVE, FUTURE, REFERENCES, BOX,
    MISTAKES, TIMELINE, FEEDBACK, INTERVIEW, APP_URL
  } from '../content.js';

  let { panel } = $props();
  const p = $derived(panel ?? {});
  const d = (s) => `${s}s`;

  const hmwParts = (() => {
    const re = new RegExp(`(${HMW.keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
    return HMW.text.split(re).map((t) => ({ t, key: HMW.keys.includes(t) }));
  })();
</script>

<div class="wrap t-{p.type}" class:bottom={p.pos === 'bottom'}>
  {#if p.type === 'title'}
    <div class="title pop">
      <div class="pixel top">{TITLE.top}</div>
      <h1 class="pixel">{TITLE.main}</h1>
      <div class="course">{TITLE.course}</div>
    </div>
  {:else if p.type === 'quest'}
    <div class="card quest pop">
      <div class="pixel tag">THE BRIEF</div>
      <div class="big">{BRIEF}</div>
    </div>
  {:else if p.type === 'caption'}
    <div class="caption pop" class:big={p.big}>
      <div class="pixel ctext">{p.text}</div>
      {#if p.sub}<div class="csub up" style:animation-delay={d(p.subDelay ?? 0.6)}>{p.sub}</div>{/if}
    </div>
  {:else if p.type === 'mistakes'}
    <div class="mistakes">
      {#each MISTAKES as m, i}
        <div class="card mcard pop" style:animation-delay={d(p.delays[i])}>
          <div class="micon">{m.icon}</div>
          <div><div class="mt">{m.t}</div><div class="sd">{m.d}</div></div>
        </div>
      {/each}
    </div>
  {:else if p.type === 'timeline'}
    <div class="timeline">
      <div class="pixel ttitle pop">Where does morning start?</div>
      <div class="track">
        {#each TIMELINE.events as e, i}
          <div class="card tev pop" class:key={e.key} style:animation-delay={d(0.4 + i * 0.6)}>
            <div class="ticon">{e.icon}</div>
            <div class="tt">{e.t}</div>
          </div>
          {#if i < TIMELINE.events.length - 1}<div class="tarrow pop" style:animation-delay={d(0.7 + i * 0.6)}>➜</div>{/if}
        {/each}
      </div>
      <div class="tnotes">
        <div class="card tnote up" style:animation-delay="3.2s">{TIMELINE.left}</div>
        <div class="card tnote ask up" style:animation-delay="4.6s">{TIMELINE.right}</div>
      </div>
    </div>
  {:else if p.type === 'feedback'}
    <div class="card feedback pop">
      <div class="pixel tag">PROTOTYPE FEEDBACK · ASSUMPTION TESTING</div>
      <div class="sd assume">{FEEDBACK.assumption}</div>
      <div class="fcols">
        {#each FEEDBACK.cols as c, i}
          <div class="fcol up" style:animation-delay={d(0.6 + i * 0.7)}>
            <div class="fhead">{c.icon} <b>{c.t}</b></div>
            <div class="fd">{c.d}</div>
            <div class="num pixel">{#key i}<Counter value={c.value} delay={(0.9 + i * 0.7) * 1000} />{/key}%</div>
            <div class="fd"><b>{c.s}</b></div>
          </div>
        {/each}
      </div>
      <div class="dev up" style:animation-delay="3.2s">
        <span class="pixel dtag">PRODUCT DEVELOPMENT</span>
        {#each FEEDBACK.dev as x}<span>✔ {x}</span>{/each}
      </div>
      <div class="src">{FEEDBACK.src}</div>
    </div>
  {:else if p.type === 'level'}
    <div class="level pop">
      <div class="pixel lv">PHASE {p.n}</div>
      <div class="pixel lname">{p.name}</div>
      <div class="lsub">{p.sub}</div>
    </div>
  {:else if p.type === 'stats'}
    <div class="grid4">
      {#each STATS as s, i}
        <div class="card stat pop" style:animation-delay={d(0.5 + i * p.step)}>
          <div class="num pixel">{s.prefix ?? ''}{#key i}<Counter value={s.value} delay={(0.5 + i * p.step) * 1000} />{/key}{s.suffix}</div>
          <div class="stext">{s.text}</div>
          <div class="src">{s.src}</div>
        </div>
      {/each}
    </div>
  {:else if p.type === 'survey'}
    <div class="card survey pop">
      <div class="pixel tag">QUALITATIVE SURVEY</div>
      <div class="sgrid">
        <div><b>Goal</b>{SURVEY.goal}</div>
        <div><b>Target group</b>{SURVEY.target}</div>
        <div><b>Method</b>{SURVEY.method}</div>
        <div><b>Sample</b>n = {SURVEY.n} · {SURVEY.format}</div>
        <div><b>Inclusion</b>{SURVEY.include}</div>
        <div><b>Exclusion</b>{SURVEY.exclude}</div>
      </div>
    </div>
  {:else if p.type === 'findings'}
    <div class="grid4">
      {#each FINDINGS as f, i}
        <div class="card stat pop" style:animation-delay={d(0.3 + i * p.step)}>
          <div class="num pixel">{f.big}</div>
          {#if f.meter}<div class="meter"><div style:width="{(f.meter / 5) * 100}%"></div></div>{/if}
          <div class="stext">{f.text}</div>
        </div>
      {/each}
    </div>
    <div class="interview up" style:animation-delay={d(0.3 + 4 * p.step)}>
      Interview guide highlights: {INTERVIEW.join(' · ')}
    </div>
  {:else if p.type === 'persona'}
    <div class="card persona pop">
      <div class="phead">
        <div class="pixel pname">{PERSONA.name}</div>
        <div class="pmeta">{PERSONA.age} · {PERSONA.gender} · {PERSONA.location} · {PERSONA.income}</div>
        <div class="pmeta">{PERSONA.job}</div>
      </div>
      <blockquote>“{PERSONA.quote}”</blockquote>
      <div class="cols3">
        <div class="up" style:animation-delay="0.6s"><b>🎯 Goals</b>{#each PERSONA.goals as g}<div>• {g}</div>{/each}</div>
        <div class="up" style:animation-delay="1s"><b>🔁 Habits</b>{#each PERSONA.habits as g}<div>• {g}</div>{/each}</div>
        <div class="up" style:animation-delay="1.4s"><b>💢 Pain points</b>{#each PERSONA.pains as g}<div>• {g}</div>{/each}</div>
      </div>
    </div>
  {:else if p.type === 'journey'}
    <div class="journey">
      {#if p.mode === 'bad'}
        {#each JOURNEY_BAD as j, i}
          <div class="card step bad pop" style:animation-delay={d(p.delays[i])}>
            <div class="sicon">{j.icon}</div>
            <div class="pixel st">{j.title}</div>
            <div class="sd">{j.text}</div>
          </div>
          {#if i < JOURNEY_BAD.length - 1}<div class="arrow pop" style:animation-delay={d(p.delays[i + 1] - 0.3)}>➜</div>{/if}
        {/each}
      {:else}
        {#each SOLVE as s, i}
          <div class="card step good pop" style:animation-delay={d(p.delays[i])}>
            <div class="sicon">{s.icon}</div>
            <div class="pain">{s.pain}</div>
            <div class="fix">✔ {s.fix}</div>
          </div>
        {/each}
      {/if}
    </div>
  {:else if p.type === 'trust'}
    <div class="card trust pop">
      <div class="pixel tag">KEY CHALLENGE</div>
      <p>{TRUST}</p>
    </div>
  {:else if p.type === 'hmw'}
    <div class="card hmw pop">
      <div class="pixel tag">HOW MIGHT WE…</div>
      <p>
        {#each hmwParts as part}{#if part.key}<mark class:on={p.keys}>{part.t}</mark>{:else}{part.t}{/if}{/each}
      </p>
    </div>
  {:else if p.type === 'm635'}
    <div class="card m635 pop">
      <div class="pixel tag">INTUITIVE METHOD · 6-3-5 BRAINWRITING</div>
      <div class="nums">
        <div class="up" style:animation-delay="0.4s"><span class="pixel">6</span>people</div>
        <div class="up" style:animation-delay="0.9s"><span class="pixel">3</span>ideas each</div>
        <div class="up" style:animation-delay="1.4s"><span class="pixel">5</span>minutes per round</div>
      </div>
      <div class="sd">Target question: our HMW. Each round you build on the ideas already on your neighbour’s sheet.</div>
    </div>
  {:else if p.type === 'chain'}
    <div class="chain">
      {#each CHAIN as c, i}
        <div class="card link pop" class:final={i === CHAIN.length - 1} style:animation-delay={d(0.3 + i * p.step)}>
          <div class="pixel rn">ROUND {i + 1}</div>
          <div>{c}</div>
        </div>
      {/each}
    </div>
  {:else if p.type === 'scores'}
    <div class="grid4">
      {#each CONCEPTS as c, i}
        <div class="card concept pop" class:win={c.win} class:dim={!c.win} style:animation-delay={d(i * 0.25)}>
          <div class="cname">{c.name}</div>
          <div class="cdesc">{c.desc}</div>
          <div class="from">started as: {c.from}</div>
          <div class="score pixel">{c.score}/{SCORE_MAX}</div>
          <div class="locks">
            {#each KEYS as k, j}<span class="pop" style:animation-delay={d(1.6 + j * 0.25)} title={k}>{c.keys[j] ? '🔓' : '🔒'}</span>{/each}
          </div>
        </div>
      {/each}
    </div>
    <div class="card why up" style:animation-delay="3.4s">
      <span class="pixel dtag">WHY THIS ONE?</span>
      {#each WHY as w}<span>✔ {w}</span>{/each}
    </div>
  {:else if p.type === 'scamper'}
    <div class="scamper">
      {#each SCAMPER as s, i}
        <div class="tile">
          <div class="inner" style:animation-delay={d(0.4 + i * p.step)}>
            <div class="front card pixel">{s.l}</div>
            <div class="back card">
              <div class="pixel sl">{s.w}</div>
              {#each s.ideas as idea}<div class="si">{idea}</div>{/each}
            </div>
          </div>
        </div>
      {/each}
    </div>
  {:else if p.type === 'reveal'}
    <div class="card reveal pop">
      <div class="pixel tag">OUR IDEA</div>
      <div class="iname">{IDEA.name}</div>
      <div class="sd">{IDEA.tagline}</div>
      <div class="steps">
        {#each IDEA.steps as s, i}
          <div class="istep pop" style:animation-delay={d(0.4 + i * 1.6)}>
            <span class="sicon">{s.icon}</span><b>{s.t}</b><span>{s.d}</span>
          </div>
        {/each}
      </div>
    </div>
  {:else if p.type === 'box'}
    <div class="boxinfo">
      <div class="card bcard pop">
        <div class="pixel tag">PROTOTYPE · {p.open ? 'INSIDE' : 'FROM SKETCH TO 3D'}</div>
        <div class="iname small">{BOX.name}</div>
        {#if !p.open}
          <div class="sd">{BOX.dims} · {BOX.labels}</div>
          <div class="feat">
            {#each BOX.features as f, i}<span class="up" style:animation-delay={d(0.5 + i * 0.3)}>{f.icon} {f.t}</span>{/each}
          </div>
        {:else}
          <div class="feat">
            {#each BOX.inside as f, i}<span class="up big" style:animation-delay={d(1 + i * 0.4)}>{f.icon} {f.t}</span>{/each}
          </div>
          <div class="slogan">{BOX.slogan}</div>
        {/if}
      </div>
    </div>
  {:else if p.type === 'app'}
    <div class="appwrap">
      <div class="card apptext pop">
        <div class="pixel tag">THE APP · LIVE DEMO</div>
        <div class="iname small">Browse → Map → Order → Pick up → Rate</div>
        <div class="sd">Verified cooks, ratings, allergens and pickup times, all in one place.</div>
        <div class="qrrow"><img src={QR} alt="QR code to the app" /><span><b>Scan to try it on your phone</b><small>{APP_URL.replace('https://', '')}</small></span></div>
      </div>
      <App />
    </div>
  {:else if p.type === 'future'}
    <div class="future">
      <div class="pillars">
        {#each FUTURE.pillars as f, i}
          <div class="card pillar up" style:animation-delay={d(0.2 + i * 0.4)}><span>{f.icon}</span>{f.t}</div>
        {/each}
      </div>
      <div class="card msg pop" style:animation-delay="1.6s">
        <div class="pixel">{FUTURE.message}</div>
        <div class="sd">{FUTURE.sub}</div>
      </div>
    </div>
  {:else if p.type === 'recap'}
    <div class="recap pop"><div class="pixel">Our journey</div></div>
  {:else if p.type === 'thanks'}
    <div class="credits pop">
      <div class="pixel ct">THANK YOU!</div>
      <div class="names">
        {#each TEAM as m, i}<div class="up" style:animation-delay={d(0.3 + i * 0.15)}><b>{m.name}</b></div>{/each}
      </div>
      <div class="pixel q">Questions?</div>
      <div class="qrthanks up" style:animation-delay="1.4s"><img src={QR} alt="QR code to the app" /><span>Try the app</span></div>
    </div>
  {:else if p.type === 'refs'}
    <div class="card refs up">
      <div class="pixel tag">REFERENCES</div>
      <ol>{#each REFERENCES as r}<li>{r}</li>{/each}</ol>
      <div class="sd">Appendix: questionnaire, interview responses and desk research.</div>
    </div>
  {/if}
</div>

<style>
  .wrap { position: absolute; top: 11vh; left: 50%; transform: translateX(-50%); width: min(1180px, 92vw); display: flex; flex-direction: column; align-items: center; pointer-events: none; font-size: clamp(13px, 1.25vw, 20px); }
  .grid4, .chain, .scamper, .journey, .survey, .persona, .future { align-self: stretch; }
  .tag { font-size: 0.68em; color: var(--accent); margin-bottom: 0.8em; }
  .sd { opacity: 0.85; }

  .title { text-align: center; color: #fff; margin-top: 3vh; }
  .title .top { color: var(--gold); font-size: 0.9em; }
  .title h1 { font-size: clamp(26px, 4.4vw, 72px); line-height: 1.25; white-space: pre-line; margin: 0.4em 0; text-shadow: 5px 5px 0 #000, 0 0 30px rgba(255,212,59,.35); }
  .course { opacity: 0.8; }

  .quest { padding: 1.4em 2.4em; text-align: center; }
  .quest .big { font-size: 2em; font-weight: 900; }

  .level { text-align: center; color: #fff; margin-top: 4vh; }
  .lv { color: var(--gold); font-size: 1.1em; }
  .lname { font-size: clamp(26px, 3.8vw, 60px); margin: 0.45em 0; text-shadow: 4px 4px 0 #000; }
  .lsub { font-size: 1.2em; font-weight: 800; opacity: 0.9; }

  .grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1vw; }
  .stat { padding: 1em; }
  .num { font-size: 1.7em; color: var(--accent); margin-bottom: 0.5em; }
  .stext { font-weight: 700; line-height: 1.3; }
  .src { font-size: 0.7em; opacity: 0.6; margin-top: 0.6em; }
  .meter { height: 14px; border: 3px solid var(--ink); border-radius: 6px; margin-bottom: 0.5em; background: #eee; }
  .meter div { height: 100%; background: var(--gold); }

  .survey { padding: 1.2em 1.5em; }
  .sgrid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.8em 1.4em; font-size: 0.92em; }
  .sgrid b { display: block; font-size: 0.8em; text-transform: uppercase; color: #868e96; }

  .persona { padding: 1em 1.4em; border-color: #e8590c; max-width: 820px; margin-left: auto; margin-right: 6%; align-self: flex-end; }
  .pname { color: #e8590c; font-size: 1.1em; }
  .pmeta { font-size: 0.85em; opacity: 0.8; margin-top: 0.25em; }
  blockquote { margin: 0.6em 0; font-size: 1.1em; font-weight: 800; font-style: italic; border-left: 6px solid #e8590c; padding-left: 0.7em; }
  .cols3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1em; font-size: 0.86em; }
  .cols3 b { display: block; margin-bottom: 0.2em; }

  .journey { display: flex; align-items: stretch; gap: 0.8vw; justify-content: center; }
  .step { padding: 0.9em; text-align: center; flex: 1; max-width: 300px; }
  .step.bad { border-color: #c92a2a; }
  .step.good { border-color: #2b8a3e; }
  .sicon { font-size: 1.8em; }
  .st { font-size: 0.75em; margin: 0.5em 0; color: #c92a2a; }
  .pain { text-decoration: line-through; opacity: 0.6; font-size: 0.9em; margin: 0.3em 0; }
  .fix { font-weight: 800; color: #2b8a3e; }
  .arrow { align-self: center; font-size: 2em; color: #fff; }

  .trust, .hmw { padding: 1.3em 1.8em; max-width: 900px; }
  .trust p { font-size: 1.2em; font-weight: 700; margin: 0; }
  .hmw p { font-size: clamp(16px, 1.75vw, 30px); font-weight: 800; line-height: 1.4; margin: 0; }
  mark { background: none; border-radius: 6px; padding: 0 0.1em; }
  mark.on { animation: markOn 0.5s both; }
  mark.on:nth-of-type(2) { animation-delay: 0.4s; }
  mark.on:nth-of-type(3) { animation-delay: 0.8s; }
  mark.on:nth-of-type(4) { animation-delay: 1.2s; }
  @keyframes markOn { to { background: var(--gold); box-shadow: 0 0 0 3px var(--ink); } }

  .m635 { padding: 1.2em 1.6em; text-align: center; }
  .nums { display: flex; justify-content: center; gap: 3vw; margin: 0.6em 0; font-weight: 800; }
  .nums span { display: block; font-size: 2.2em; color: var(--accent); margin-bottom: 0.2em; }

  .chain { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.6vw; }
  .link { padding: 0.7em; font-weight: 800; font-size: 0.92em; }
  .link.final { background: var(--gold); }
  .rn { font-size: 0.55em; color: var(--accent); margin-bottom: 0.4em; }

  .wrap.bottom { top: auto; bottom: 5vh; }
  .caption { text-align: center; color: #fff; }
  .ctext { font-size: clamp(16px, 2vw, 32px); text-shadow: 4px 4px 0 #000; line-height: 1.4; }
  .caption.big .ctext { font-size: clamp(30px, 5vw, 84px); color: var(--gold); }
  .csub { font-size: 1.4em; font-weight: 800; margin-top: 0.6em; text-shadow: 2px 2px 0 #000; }
  .t-mistakes { top: auto; bottom: 4vh; }
  .mistakes { align-self: stretch; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1vw; }
  .mcard { padding: 0.8em 1em; display: flex; gap: 0.7em; align-items: center; border-color: #c92a2a; }
  .micon { font-size: 2em; }
  .mt { font-weight: 900; color: #c92a2a; }
  .timeline { align-self: stretch; display: flex; flex-direction: column; align-items: center; gap: 1.2em; }
  .ttitle { color: var(--gold); font-size: 1.3em; text-shadow: 3px 3px 0 #000; }
  .track { display: flex; align-items: stretch; gap: 0.6vw; }
  .tev { padding: 0.8em 1em; text-align: center; width: 11vw; min-width: 120px; }
  .tev.key { animation: popIn .5s both, keyOn .6s 2.8s both; }
  @keyframes keyOn { to { background: var(--gold); transform: scale(1.12); } }
  .ticon { font-size: 2em; }
  .tt { font-weight: 800; }
  .tarrow { align-self: center; color: #fff; font-size: 1.8em; }
  .tnotes { display: flex; gap: 2vw; }
  .tnote { padding: 0.8em 1.1em; max-width: 380px; font-weight: 700; }
  .tnote.ask { background: #fff3bf; font-weight: 900; }
  .t-feedback { top: 9vh; }
  .feedback { padding: 1em 1.4em; max-width: 1000px; margin-left: 8vw; }
  .assume { font-size: 0.85em; margin-bottom: 0.6em; }
  .fcols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.2vw; }
  .fcol { border: 3px solid var(--ink); border-radius: 12px; padding: 0.6em 0.8em; background: #f8f9fa; }
  .fhead { font-size: 1.1em; }
  .fd { font-size: 0.85em; margin: 0.3em 0; }
  .fcol .num { margin: 0.2em 0 0; }
  .dev, .why { display: flex; flex-wrap: wrap; gap: 0.4em 1.2em; align-items: center; margin-top: 0.8em; font-weight: 800; font-size: 0.85em; }
  .why { padding: 0.6em 1em; align-self: stretch; }
  .dtag { font-size: 0.65em; color: var(--accent); }
  .interview { color: #fff; font-weight: 800; margin-top: 0.8em; text-shadow: 2px 2px 0 #000; }
  .concept { padding: 0.9em; position: relative; }
  .concept.win { animation: popIn .5s both, winIn .6s 2.8s both; }
  .concept.dim { animation: popIn .5s both, dimIn .6s 2.8s both; }
  @keyframes winIn { to { transform: scale(1.07) translateY(-6px); background: #fff3bf; } }
  @keyframes dimIn { to { opacity: 0.5; filter: grayscale(0.7); } }
  .cname { font-weight: 900; font-size: 1.05em; }
  .cdesc { font-size: 0.85em; margin: 0.3em 0; }
  .from { font-size: 0.75em; opacity: 0.6; font-style: italic; }
  .score { margin-top: 0.6em; color: var(--accent); }
  .locks { margin-top: 0.4em; font-size: 1.2em; letter-spacing: 0.15em; display: flex; gap: 2px; }
  .locks span { display: inline-block; }

  .scamper { display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.6vw; perspective: 900px; }
  .tile { height: 22vh; }
  .inner { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; animation: flip .8s cubic-bezier(.2,.9,.3,1.2) both; }
  @keyframes flip { from { transform: rotateY(0); } to { transform: rotateY(180deg); } }
  .front, .back { position: absolute; inset: 0; backface-visibility: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
  .front { font-size: 2.6em; color: var(--accent); background: #fff3bf; }
  .back { transform: rotateY(180deg); padding: 0.4em; gap: 0.35em; font-size: 0.8em; }
  .sl { font-size: 0.55em; color: var(--accent); }
  .si { font-weight: 800; line-height: 1.2; }

  .reveal { padding: 1.2em 1.8em; text-align: center; max-width: 980px; }
  .iname { font-size: 1.8em; font-weight: 900; }
  .iname.small { font-size: 1.3em; }
  .steps { display: flex; gap: 1vw; margin-top: 0.8em; }
  .istep { flex: 1; border: 3px solid var(--ink); background: #fff3bf; border-radius: 12px; padding: 0.6em; display: flex; flex-direction: column; gap: 0.2em; }

  .boxinfo { align-self: stretch; display: flex; justify-content: flex-end; }
  .t-box { top: auto; bottom: 5vh; }
  .bcard { padding: 1em 1.4em; max-width: 620px; }
  .feat { display: flex; flex-wrap: wrap; gap: 0.5em; margin-top: 0.6em; }
  .feat span { background: #ebfbee; border: 2px solid #2b8a3e; border-radius: 99px; padding: 0.2em 0.7em; font-weight: 800; font-size: 0.9em; }
  .feat span.big { font-size: 1.1em; }
  .slogan { margin-top: 0.6em; font-style: italic; font-weight: 900; color: #2b8a3e; }

  .t-app { top: 9vh; }
  .appwrap { align-self: stretch; display: flex; justify-content: center; align-items: center; gap: 3vw; }
  .apptext { padding: 1.2em 1.5em; max-width: 380px; }
  .qrrow { display: flex; gap: 0.8em; align-items: center; margin-top: 0.9em; }
  .qrrow img, .qrthanks img { width: 7.5em; height: 7.5em; background: #fff; padding: 6px; border: 3px solid var(--ink); border-radius: 10px; image-rendering: pixelated; }
  .qrrow span { display: flex; flex-direction: column; gap: 0.3em; }
  .qrrow small { opacity: 0.7; word-break: break-all; }
  .qrthanks { display: inline-flex; flex-direction: column; align-items: center; gap: 0.4em; margin-top: 1em; font-weight: 800; }

  .future { display: flex; flex-direction: column; align-items: center; gap: 1.2em; }
  .pillars { display: flex; gap: 2vw; }
  .pillar { padding: 1em 1.4em; font-weight: 900; font-size: 1.1em; display: flex; flex-direction: column; align-items: center; gap: 0.3em; }
  .pillar span { font-size: 1.8em; }
  .msg { padding: 1em 2em; text-align: center; background: var(--gold); }
  .msg .pixel { font-size: 1.1em; margin-bottom: 0.5em; }

  .recap { color: var(--gold); font-size: 1.5em; text-shadow: 3px 3px 0 #000; margin-top: -5vh; }
  .credits { text-align: center; color: #fff; }
  .ct { color: var(--gold); font-size: 2em; margin-bottom: 0.8em; text-shadow: 4px 4px 0 #000; }
  .names { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5em 3vw; font-size: 1.15em; }
  .q { margin-top: 1.2em; font-size: 1.3em; text-shadow: 3px 3px 0 #000; }
  .refs { padding: 1.4em 2em; font-size: 0.85em; max-height: 76vh; overflow: auto; }
  .refs li { margin-bottom: 0.6em; }
</style>
