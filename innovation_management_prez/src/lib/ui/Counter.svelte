<script>
  import { onMount } from 'svelte';
  let { value, duration = 1100, delay = 0 } = $props();
  let shown = $state(0);
  onMount(() => {
    if (value == null) return;
    let raf, t0;
    const step = (t) => {
      t0 ??= t + delay;
      const k = Math.max(0, Math.min(1, (t - t0) / duration));
      shown = Math.round(value * (1 - Math.pow(1 - k, 3)) * 10) / 10;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  });
</script>

{value == null ? '?' : Number.isInteger(value) ? Math.round(shown) : shown.toFixed(1)}
