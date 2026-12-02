<script>
  let { hud, mood } = $props();
  const NX = [19, 46, 78, 103, 128];
</script>

{#if hud}
  <div class="hud up">
    <div class="phase">
      <svg viewBox="0 0 150 50" class="mini">
        <path d="M4 25 L33 5 L62 25 L33 45 Z" fill="#16a8a0" stroke="#fff" stroke-width="2" />
        <path d="M65 25 L104 5 L146 25 L104 45 Z" fill="#3c4ba8" stroke="#fff" stroke-width="2" />
        {#if hud.at != null}<circle cx={NX[hud.at]} cy="25" r="6" fill="#ff6b6b" />{/if}
      </svg>
      <span class="pixel name">{hud.level}</span>
      {#if hud.by}<span class="by">🎤 {hud.by}</span>{/if}
    </div>
    {#if mood != null}
      <div class="mood">
        <span class="pixel">SARAH</span>
        <div class="bar"><div class="fill" style:width="{mood}%" class:low={mood < 30}></div></div>
        <span>{mood < 30 ? '😩' : mood < 70 ? '🙂' : '😄'}</span>
      </div>
    {/if}
  </div>
{/if}

<style>
  .hud { position: absolute; top: 2vh; left: 2vw; right: 2vw; display: flex; justify-content: space-between; align-items: center; }
  .phase { display: flex; align-items: center; gap: 0.8vw; color: #fff; background: rgba(0,0,0,.35); padding: 0.5vh 0.9vw; border-radius: 99px; }
  .mini { width: clamp(56px, 5.5vw, 92px); }
  .name { font-size: clamp(9px, 0.85vw, 13px); color: var(--gold); }
  .by { font-weight: 800; font-size: clamp(11px, 0.95vw, 15px); padding-left: 0.6vw; border-left: 2px solid rgba(255,255,255,.4); }
  .mood { display: flex; align-items: center; gap: 0.6vw; font-size: clamp(10px, 1vw, 15px); color: #fff; background: rgba(0,0,0,.35); padding: 0.6vh 0.9vw; border-radius: 99px; }
  .bar { width: clamp(90px, 11vw, 200px); height: 14px; border: 2px solid #fff; border-radius: 6px; background: rgba(255,255,255,.15); overflow: hidden; }
  .fill { height: 100%; background: linear-gradient(90deg, #51cf66, #94d82d); transition: width 6s ease; }
  .fill.low { background: linear-gradient(90deg, #fa5252, #ff8787); }
</style>
