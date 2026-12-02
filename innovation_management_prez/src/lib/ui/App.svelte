<script>
  import { APP } from '../content.js';
  let screen = $state('home');
  let meal = $state(APP.meals[0]);
  let slot = $state(APP.slots[1]);
  let filter = $state('All');
  let rating = $state(0);
  const filters = ['All', 'Veg', 'Halal'];
  const list = $derived(filter === 'All' ? APP.meals : APP.meals.filter((m) => m.tags.includes(filter)));
  const stop = (e) => e.stopPropagation();
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="phone" onclick={stop} onkeydown={stop}>
  <div class="notch"></div>
  <div class="bar"><span>7:02</span><span>●●● 🔋</span></div>

  {#if screen === 'home'}
    <div class="scr" >
      <div class="hello">Good morning, Sarah 👋</div>
      <div class="sub">Order tonight, pick up tomorrow</div>
      <div class="chips">
        {#each filters as f}<button class:on={filter === f} onclick={() => (filter = f)}>{f}</button>{/each}
      </div>
      {#each list as m (m.id)}
        <button class="meal" onclick={() => { meal = m; screen = 'meal'; }}>
          <span class="ic">{m.icon}</span>
          <span class="mi"><b>{m.name}</b><small>by {m.cook} · ⭐ {m.rating} · {m.distance}</small></span>
          <span class="pr">€{m.price.toFixed(2)}</span>
        </button>
      {/each}
    </div>
  {:else if screen === 'meal'}
    <div class="scr">
      <button class="back" onclick={() => (screen = 'home')}>‹ Back</button>
      <div class="hero">{meal.icon}</div>
      <div class="hello">{meal.name}</div>
      <div class="cook">👩‍🍳 {meal.cook} · ⭐ {meal.rating} · <span class="ver">✔ verified cook</span></div>
      <div class="info">🏷 {meal.tags.join(' · ')}<br />⚠ Allergens: {meal.allergens}</div>
      <div class="lbl">Pickup tomorrow</div>
      <div class="chips">
        {#each APP.slots as s}<button class:on={slot === s} onclick={() => (slot = s)}>{s}</button>{/each}
      </div>
      <button class="cta" onclick={() => (screen = 'done')}>Order for €{meal.price.toFixed(2)}</button>
    </div>
  {:else if screen === 'done'}
    <div class="scr center">
      <div class="big">✅</div>
      <div class="hello">Ordered!</div>
      <div class="sub">{meal.name} · ready at <b>{slot}</b></div>
      <div class="code">#{(meal.id * 4711) % 9000 + 1000}</div>
      <div class="sub">📍 {APP.pickup}</div>
      <button class="cta" onclick={() => (screen = 'rate')}>I picked it up</button>
    </div>
  {:else}
    <div class="scr center">
      <div class="big">{meal.icon}</div>
      <div class="hello">How was it?</div>
      <div class="stars">
        {#each [1, 2, 3, 4, 5] as n}<button onclick={() => (rating = n)}>{n <= rating ? '⭐' : '☆'}</button>{/each}
      </div>
      <div class="sub">{rating ? `Thanks! ${meal.cook} gets your ${rating}★ rating.` : `Rate ${meal.cook}'s cooking`}</div>
      <button class="cta" onclick={() => { screen = 'home'; rating = 0; }}>Back to menu</button>
    </div>
  {/if}
</div>

<style>
  .phone { pointer-events: auto; cursor: default; width: clamp(240px, 19vw, 320px); height: min(64vh, 620px); background: #fffaf3; border: 7px solid #15161c; border-radius: 38px; box-shadow: 10px 12px 0 rgba(0,0,0,.35); position: relative; overflow: hidden; font-size: clamp(11px, 0.9vw, 15px); animation: popIn .6s both; }
  .notch { position: absolute; top: 6px; left: 50%; width: 34%; height: 18px; transform: translateX(-50%); background: #15161c; border-radius: 10px; }
  .bar { display: flex; justify-content: space-between; padding: 8px 18px 4px; font-weight: 800; font-size: 0.8em; }
  .scr { padding: 6px 14px; display: flex; flex-direction: column; gap: 7px; height: calc(100% - 34px); overflow: auto; animation: slideUp .3s both; }
  .center { align-items: center; text-align: center; justify-content: center; }
  .hello { font-weight: 900; font-size: 1.3em; }
  .sub { opacity: .75; }
  .chips { display: flex; gap: 6px; flex-wrap: wrap; }
  button { font: inherit; cursor: pointer; border: none; background: none; }
  .chips button { border: 2px solid #15161c; border-radius: 99px; padding: 3px 10px; font-weight: 800; background: #fff; }
  .chips button.on { background: #e8590c; color: #fff; }
  .meal { display: flex; align-items: center; gap: 8px; text-align: left; background: #fff; border: 2px solid #eee; border-radius: 14px; padding: 8px; transition: transform .15s; }
  .meal:hover { transform: scale(1.03); border-color: #e8590c; }
  .ic { font-size: 1.9em; }
  .mi { flex: 1; display: flex; flex-direction: column; }
  .mi small { opacity: .65; }
  .pr { font-weight: 900; color: #2b8a3e; }
  .back { align-self: flex-start; font-weight: 800; color: #e8590c; }
  .hero { font-size: 4em; text-align: center; background: #fff3e6; border-radius: 18px; }
  .cook { font-size: .9em; }
  .ver { color: #2b8a3e; font-weight: 800; }
  .info { background: #f1f3f5; border-radius: 10px; padding: 6px 8px; font-size: .88em; }
  .lbl { font-weight: 900; font-size: .9em; }
  .cta { margin-top: auto; background: #2b8a3e; color: #fff; border-radius: 14px; padding: 10px; font-weight: 900; font-size: 1.05em; width: 100%; }
  .cta:hover { filter: brightness(1.1); }
  .big { font-size: 4em; }
  .code { font-family: var(--pixel); font-size: 1.6em; background: #fff3bf; border: 3px dashed #15161c; padding: 8px 14px; border-radius: 10px; }
  .stars button { font-size: 2em; }
</style>
