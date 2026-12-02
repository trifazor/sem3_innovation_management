<script>
  import App from '../../lib/ui/App.svelte';
  // #map / #orders / #profile opens that tab directly (used for the mock-up renders)
  const tab = ['home', 'map', 'orders', 'profile'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
</script>

<svelte:head>
  <title>Tiffin · homemade breakfast</title>
  <meta name="theme-color" content="#fffaf3" />
</svelte:head>

<div class="page"><App full {tab} /></div>

<style>
  .page { height: 100dvh; background: #fffaf3; }
</style>
