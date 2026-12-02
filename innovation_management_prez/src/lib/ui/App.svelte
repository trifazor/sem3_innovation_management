<script>
  import { APP } from '../content.js';

  /** full = real phone web app (fills the screen); otherwise a phone mock-up for the slide */
  let { full = false, tab: tab0 = 'home' } = $props();

  const KEY = 'tiffin-orders-v1';
  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) ?? null; } catch { return null; }
  };
  const save = (v) => {
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private mode: keep in memory */ }
  };

  // svelte-ignore state_referenced_locally
  let tab = $state(tab0);
  let view = $state(null); // null | {type:'meal', meal} | {type:'done', order}
  let filter = $state('All');
  let query = $state('');
  let slot = $state(APP.slots[1]);
  let qty = $state(1);
  let picked = $state(null); // map: selected meal
  let orders = $state(load() ?? APP.past.map((o) => ({ ...o, status: 'done' })));
  $effect(() => save(orders));

  const filters = ['All', 'Veg', 'Halal', 'Under €3.50'];
  const byId = (id) => APP.meals.find((m) => m.id === id);
  const list = $derived(APP.meals.filter((m) =>
    (filter === 'All' || (filter === 'Under €3.50' ? m.price < 3.5 : m.tags.includes(filter))) &&
    (!query || (m.name + m.cook).toLowerCase().includes(query.toLowerCase()))));
  const active = $derived(orders.filter((o) => o.status === 'active'));
  const pastOrders = $derived(orders.filter((o) => o.status === 'done'));
  const spent = $derived(pastOrders.reduce((s, o) => s + byId(o.meal).price * (o.qty ?? 1), 0));

  const code = (o) => String((o.id * 4711) % 9000 + 1000);
  const eur = (n) => `€${n.toFixed(2)}`;

  function open(meal) { view = { type: 'meal', meal }; qty = 1; }
  function order(meal) {
    const o = { id: Date.now() % 100000, meal: meal.id, date: 'Tomorrow', slot, qty, status: 'active', rated: 0 };
    orders = [o, ...orders];
    view = { type: 'done', order: o };
  }
  function pickedUp(o) { orders = orders.map((x) => (x.id === o.id ? { ...x, status: 'done', date: 'Today' } : x)); }
  function rate(o, n) { orders = orders.map((x) => (x.id === o.id ? { ...x, rated: n } : x)); }
  function go(t) { tab = t; view = null; picked = null; }
  function reset() { orders = APP.past.map((o) => ({ ...o, status: 'done' })); go('home'); }
  const stop = (e) => e.stopPropagation();
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="phone" class:full onclick={stop} onkeydown={stop}>
  {#if !full}<div class="notch"></div><div class="bar"><span>7:02</span><span>●●● 🔋</span></div>{/if}

  <div class="body">
    {#if view?.type === 'meal'}
      {@const m = view.meal}
      <div class="scr">
        <button class="back" onclick={() => (view = null)}>‹ Back</button>
        <div class="hero">{m.icon}</div>
        <h2>{m.name}</h2>
        <div class="cookrow">
          <span class="avatar">{m.cook[0]}</span>
          <span><b>{m.cook}</b> <span class="ver">✔ verified cook</span><br /><small>⭐ {m.rating} ({m.reviews} reviews) · cooking since {m.since}</small></span>
        </div>
        <p class="desc">{m.desc}</p>
        <div class="info">
          <span>🏷 {m.tags.join(' · ')}</span><span>🔥 {m.kcal} kcal</span><span>📍 {m.distance}</span>
          <span class="allergen">⚠ Allergens: {m.allergens}</span>
          <span>🧼 Hygiene checklist ✔ · 🔒 Tamper-proof seal</span>
        </div>
        <div class="lbl">Pickup tomorrow at the campus gate</div>
        <div class="chips">
          {#each APP.slots as s}<button class:on={slot === s} onclick={() => (slot = s)}>{s}</button>{/each}
        </div>
        <div class="qty">
          <button onclick={() => (qty = Math.max(1, qty - 1))}>−</button><b>{qty}</b><button onclick={() => (qty = Math.min(5, qty + 1))}>+</button>
        </div>
        <button class="cta" onclick={() => order(m)}>Order for {eur(m.price * qty)}</button>
      </div>
    {:else if view?.type === 'done'}
      {@const o = view.order}
      <div class="scr center">
        <div class="big">✅</div>
        <h2>Ordered!</h2>
        <div class="sub">{byId(o.meal).name}{o.qty > 1 ? ` × ${o.qty}` : ''} · ready <b>tomorrow {o.slot}</b></div>
        <div class="code">#{code(o)}</div>
        <div class="sub">Show this code at pickup<br />📍 {APP.pickup}</div>
        <button class="cta" onclick={() => go('orders')}>See my orders</button>
      </div>
    {:else if tab === 'home'}
      <div class="scr">
        <div class="hello">Good morning, {APP.user} 👋</div>
        <div class="sub">Order tonight, pick up tomorrow</div>
        <input class="search" placeholder="🔍 Search meals or cooks" bind:value={query} />
        <div class="chips">
          {#each filters as f}<button class:on={filter === f} onclick={() => (filter = f)}>{f}</button>{/each}
        </div>
        {#if active.length}
          <button class="banner" onclick={() => go('orders')}>🍱 {active.length} order{active.length > 1 ? 's' : ''} for tomorrow · code #{code(active[0])}</button>
        {/if}
        {#each list as m (m.id)}
          <button class="meal" onclick={() => open(m)}>
            <span class="ic">{m.icon}</span>
            <span class="mi"><b>{m.name}</b><small>by {m.cook} · ⭐ {m.rating} · {m.distance}</small>
              <span class="tags">{#each m.tags as t}<i>{t}</i>{/each}</span></span>
            <span class="pr">{eur(m.price)}</span>
          </button>
        {:else}
          <div class="sub center">No meals match.</div>
        {/each}
      </div>
    {:else if tab === 'map'}
      <div class="scr mapscr">
        <div class="maphead"><b>Cooks near campus</b><small>{APP.meals.length} cooking tomorrow</small></div>
        <div class="map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
            <rect width="100" height="100" fill="#eef3e6" />
            <path d="M-5 84 C20 78 35 92 60 86 S95 74 110 80 L110 100 L-5 100Z" fill="#a5d8ff" />
            <rect x="62" y="6" width="22" height="14" rx="3" fill="#c3e6b4" />
            <rect x="6" y="44" width="14" height="18" rx="3" fill="#c3e6b4" />
            <g stroke="#fff" stroke-linecap="round" fill="none">
              <path d="M0 40 L100 48" stroke-width="5" />
              <path d="M38 0 L52 100" stroke-width="5" />
              <path d="M0 18 C30 22 60 12 100 20" stroke-width="3" />
              <path d="M70 0 L64 100" stroke-width="3" />
              <path d="M0 66 L100 60" stroke-width="3" />
              <path d="M14 0 L24 100" stroke-width="2" />
            </g>
            <rect x="44" y="47" width="14" height="10" rx="1.5" fill="#495057" />
            <text x="51" y="45.5" font-size="3.2" text-anchor="middle" font-weight="800" fill="#343a40">HSRW campus</text>
            <text x="50" y="95" text-anchor="middle" font-size="3" fill="#1c7ed6" font-style="italic">Spoykanal</text>
          </svg>
          <div class="pin me" style:left="{APP.campus.x - 4}%" style:top="{APP.campus.y + 4}%"><span></span></div>
          {#each APP.meals as m}
            <button class="pin" class:sel={picked?.id === m.id} style:left="{m.x}%" style:top="{m.y}%" onclick={() => (picked = m)}>
              <span class="pi">{m.icon}</span><small>{eur(m.price)}</small>
            </button>
          {/each}
        </div>
        {#if picked}
          <button class="meal card2" onclick={() => open(picked)}>
            <span class="ic">{picked.icon}</span>
            <span class="mi"><b>{picked.name}</b><small>by {picked.cook} · ⭐ {picked.rating} · {picked.distance} from campus</small></span>
            <span class="pr">{eur(picked.price)} ›</span>
          </button>
        {:else}
          <div class="sub hint">Tap a pin to see the cook's meal</div>
        {/if}
      </div>
    {:else if tab === 'orders'}
      <div class="scr">
        <h2>My orders</h2>
        {#if active.length}
          <div class="lbl">Upcoming</div>
          {#each active as o (o.id)}
            {@const m = byId(o.meal)}
            <div class="order up">
              <span class="ic">{m.icon}</span>
              <span class="mi"><b>{m.name}{o.qty > 1 ? ` × ${o.qty}` : ''}</b><small>Tomorrow {o.slot} · {APP.pickup}</small>
                <span class="codesm">Pickup code #{code(o)}</span></span>
              <button class="mini" onclick={() => pickedUp(o)}>Picked up</button>
            </div>
          {/each}
        {/if}
        <div class="lbl">Past orders</div>
        {#each pastOrders as o (o.id)}
          {@const m = byId(o.meal)}
          <div class="order">
            <span class="ic">{m.icon}</span>
            <span class="mi"><b>{m.name}</b><small>{o.date} · {o.slot} · by {m.cook} · {eur(m.price * (o.qty ?? 1))}</small>
              <span class="stars">
                {#each [1, 2, 3, 4, 5] as n}<button onclick={() => rate(o, n)}>{n <= o.rated ? '★' : '☆'}</button>{/each}
                {#if !o.rated}<small class="rateme">rate {m.cook}</small>{/if}
              </span></span>
            <button class="mini ghost" onclick={() => open(m)}>Reorder</button>
          </div>
        {/each}
      </div>
    {:else}
      <div class="scr">
        <div class="profile"><span class="avatar xl">S</span><div><h2>Sarah Mitch</h2><small>International student · HSRW</small></div></div>
        <div class="statrow">
          <div><b>{pastOrders.length}</b><small>breakfasts</small></div>
          <div><b>{eur(spent)}</b><small>spent</small></div>
          <div><b>{Math.round(pastOrders.length * 25)}</b><small>min saved</small></div>
        </div>
        <div class="lbl">Dietary preferences</div>
        <div class="chips"><button class="on">Halal</button><button>Veg</button><button>Nut-free</button></div>
        <div class="lbl">Become a cook</div>
        <div class="info"><span>Earn a side income cooking breakfast at home. Hygiene check + verification required.</span></div>
        <button class="mini ghost wide" onclick={reset}>Reset demo data</button>
      </div>
    {/if}
  </div>

  <nav class="tabs">
    {#each [['home', '🏠', 'Menu'], ['map', '🗺️', 'Map'], ['orders', '🧾', 'Orders'], ['profile', '👤', 'Me']] as [id, ic, t]}
      <button class:on={tab === id && !view} onclick={() => go(id)}>
        <span>{ic}</span>{t}{#if id === 'orders' && active.length}<i class="dot">{active.length}</i>{/if}
      </button>
    {/each}
  </nav>
</div>

<style>
  .phone { pointer-events: auto; cursor: default; width: clamp(250px, 20vw, 330px); height: min(66vh, 640px); background: #fffaf3; border: 7px solid #15161c; border-radius: 38px; box-shadow: 10px 12px 0 rgba(0,0,0,.35); position: relative; overflow: hidden; font-size: clamp(11px, 0.9vw, 15px); animation: popIn .6s both; display: flex; flex-direction: column; color: #15161c; font-family: var(--body); }
  .phone.full { width: 100%; height: 100%; height: 100dvh; max-width: 520px; margin: 0 auto; border: none; border-radius: 0; box-shadow: none; font-size: 16px; animation: none; }
  .notch { position: absolute; top: 6px; left: 50%; width: 34%; height: 18px; transform: translateX(-50%); background: #15161c; border-radius: 10px; z-index: 2; }
  .bar { display: flex; justify-content: space-between; padding: 8px 18px 4px; font-weight: 800; font-size: 0.8em; }
  .body { flex: 1; min-height: 0; position: relative; }
  .scr { padding: 8px 14px 12px; display: flex; flex-direction: column; gap: 8px; height: 100%; box-sizing: border-box; overflow: auto; animation: slideUp .3s both; }
  .full .scr { padding: 16px 16px 20px; }
  .center { align-items: center; text-align: center; justify-content: center; }
  h2 { margin: 0; font-size: 1.3em; font-weight: 900; }
  .hello { font-weight: 900; font-size: 1.3em; }
  .sub { opacity: .75; }
  button { font: inherit; color: inherit; cursor: pointer; border: none; background: none; }
  .search { font: inherit; border: 2px solid #e9ecef; border-radius: 12px; padding: 7px 10px; background: #fff; }
  .chips { display: flex; gap: 6px; flex-wrap: wrap; }
  .chips button { border: 2px solid #15161c; border-radius: 99px; padding: 3px 10px; font-weight: 800; background: #fff; font-size: .9em; }
  .chips button.on { background: #e8590c; color: #fff; }
  .banner { background: #fff3bf; border: 2px dashed #15161c; border-radius: 12px; padding: 7px; font-weight: 800; text-align: left; }
  .meal, .order { display: flex; align-items: center; gap: 9px; text-align: left; background: #fff; border: 2px solid #eee; border-radius: 14px; padding: 8px; }
  .meal { transition: transform .15s; }
  .meal:hover { transform: scale(1.02); border-color: #e8590c; }
  .order.up { border-color: #2b8a3e; background: #ebfbee; }
  .ic { font-size: 1.9em; }
  .mi { flex: 1; display: flex; flex-direction: column; min-width: 0; }
  .mi small { opacity: .65; }
  .tags i { font-style: normal; font-size: .72em; font-weight: 800; background: #f1f3f5; border-radius: 6px; padding: 1px 6px; margin-right: 4px; }
  .pr { font-weight: 900; color: #2b8a3e; white-space: nowrap; }
  .back { align-self: flex-start; font-weight: 800; color: #e8590c; }
  .hero { font-size: 4em; text-align: center; background: #fff3e6; border-radius: 18px; padding: 6px 0; }
  .cookrow { display: flex; gap: 8px; align-items: center; font-size: .92em; }
  .avatar { width: 2.2em; height: 2.2em; border-radius: 50%; background: #e8590c; color: #fff; display: grid; place-items: center; font-weight: 900; flex: none; }
  .avatar.xl { width: 3.2em; height: 3.2em; font-size: 1.2em; }
  .ver { color: #2b8a3e; font-weight: 800; font-size: .9em; }
  .desc { margin: 0; font-size: .92em; }
  .info { background: #f1f3f5; border-radius: 10px; padding: 7px 9px; font-size: .86em; display: flex; flex-direction: column; gap: 3px; }
  .allergen { color: #c92a2a; font-weight: 800; }
  .lbl { font-weight: 900; font-size: .9em; margin-top: 4px; }
  .qty { display: flex; align-items: center; gap: 12px; align-self: flex-start; }
  .qty button { width: 1.9em; height: 1.9em; border-radius: 50%; border: 2px solid #15161c; font-weight: 900; }
  .cta { margin-top: auto; background: #2b8a3e; color: #fff; border-radius: 14px; padding: 11px; font-weight: 900; font-size: 1.05em; width: 100%; }
  .cta:hover { filter: brightness(1.1); }
  .big { font-size: 4em; }
  .code { font-family: var(--pixel); font-size: 1.6em; background: #fff3bf; border: 3px dashed #15161c; padding: 8px 14px; border-radius: 10px; }
  .codesm { font-weight: 900; color: #2b8a3e; font-size: .85em; }
  .mini { background: #2b8a3e; color: #fff; border-radius: 10px; padding: 5px 9px; font-weight: 800; font-size: .8em; white-space: nowrap; }
  .mini.ghost { background: #fff; color: #15161c; border: 2px solid #15161c; }
  .mini.wide { margin-top: auto; padding: 8px; }
  .stars { display: flex; align-items: center; gap: 1px; }
  .stars button { color: #f59f00; font-size: 1.15em; padding: 0 1px; }
  .rateme { margin-left: 4px; color: #e8590c; opacity: 1 !important; font-weight: 800; }

  .mapscr { padding: 0 !important; gap: 0; position: relative; }
  .maphead { position: absolute; top: 8px; left: 10px; right: 10px; z-index: 3; background: #fff; border-radius: 12px; padding: 6px 10px; box-shadow: 0 2px 8px rgba(0,0,0,.15); display: flex; justify-content: space-between; align-items: center; }
  .maphead small { opacity: .6; }
  .map { position: relative; flex: 1; overflow: hidden; }
  .map svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .pin { position: absolute; transform: translate(-50%, -100%); display: flex; flex-direction: column; align-items: center; z-index: 2; }
  .pin .pi { background: #fff; border: 2px solid #15161c; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); width: 2em; height: 2em; display: grid; place-items: center; box-shadow: 2px 2px 0 rgba(0,0,0,.25); }
  .pin .pi { font-size: 1em; }
  .pin small { background: #15161c; color: #fff; border-radius: 6px; padding: 0 4px; font-weight: 800; font-size: .7em; margin-top: 3px; }
  .pin.sel .pi { background: #e8590c; transform: rotate(-45deg) scale(1.25); }
  .pin.me span { display: block; width: 14px; height: 14px; border-radius: 50%; background: #1c7ed6; border: 3px solid #fff; box-shadow: 0 0 0 6px rgba(28,126,214,.25); }
  .card2 { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 3; box-shadow: 0 4px 14px rgba(0,0,0,.2); }
  .hint { position: absolute; bottom: 12px; left: 0; right: 0; text-align: center; z-index: 3; font-weight: 800; }

  .profile { display: flex; gap: 12px; align-items: center; }
  .statrow { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .statrow div { background: #fff; border: 2px solid #eee; border-radius: 12px; padding: 7px; text-align: center; display: flex; flex-direction: column; }
  .statrow b { font-size: 1.15em; color: #e8590c; }
  .statrow small { opacity: .65; }

  .tabs { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 2px solid #eee; background: #fff; padding: 4px 0 6px; }
  .full .tabs { padding-bottom: max(8px, env(safe-area-inset-bottom)); }
  .tabs button { display: flex; flex-direction: column; align-items: center; font-size: .72em; font-weight: 800; opacity: .55; position: relative; }
  .tabs button span { font-size: 1.5em; }
  .tabs button.on { opacity: 1; color: #e8590c; }
  .dot { position: absolute; top: 0; right: 22%; background: #e8590c; color: #fff; font-style: normal; border-radius: 99px; font-size: .8em; padding: 0 5px; }
</style>
