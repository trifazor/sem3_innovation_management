<script>
  import { onMount } from 'svelte';
  import { asset } from '$app/paths';
  import { Stage } from '../lib/engine/stage.js';
  import { STATES } from '../lib/beats.js';
  import Hud from '../lib/ui/Hud.svelte';
  import Panel from '../lib/ui/Panel.svelte';

  const base = asset('/').replace(/\/$/, '');
  let canvas;
  let stage;
  let i = $state(0);
  let ready = $state(false);
  const st = $derived(STATES[i]);

  function go(n) {
    n = Math.max(0, Math.min(STATES.length - 1, n));
    if (n === i) return;
    i = n;
    history.replaceState(null, '', '#' + i);
    stage?.apply(STATES[i]);
  }

  // Only forward / backward, like slides (also works with presentation clickers).
  function key(e) {
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(i + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); go(i - 1); }
  }

  onMount(() => {
    let dead = false;
    (async () => {
      await Promise.all([document.fonts.load('900 64px Nunito'), document.fonts.load('16px "Press Start 2P"')]).catch(() => {});
      if (dead) return;
      stage = new Stage(canvas, { base });
      const h = parseInt(location.hash.slice(1));
      if (h >= 0 && h < STATES.length) i = h;
      stage.apply(STATES[i], true);
      ready = true;
    })();
    window.addEventListener('keydown', key);
    return () => {
      dead = true;
      window.removeEventListener('keydown', key);
      stage?.dispose();
    };
  });
</script>

<canvas bind:this={canvas}></canvas>

<div class="overlay">
  {#if ready}
    <Hud hud={st.ui.hud} mood={st.ui.mood} />
    {#key st.ui.panel?.type + (st.ui.panel?.n ?? '')}
      {#if st.ui.panel}<Panel panel={st.ui.panel} />{/if}
    {/key}
  {/if}
  <div class="meta">{i + 1} / {STATES.length}</div>
</div>

<style>
  canvas { position: fixed; inset: 0; width: 100vw; height: 100vh; display: block; }
  .overlay { position: fixed; inset: 0; user-select: none; pointer-events: none; }
  .meta { position: absolute; right: 1.2vw; bottom: 1vh; font-size: 11px; color: rgba(255, 255, 255, 0.45); }
</style>
