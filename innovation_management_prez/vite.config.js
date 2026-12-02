import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { defineConfig } from 'vite';

// GitHub Pages serves project sites at /<repo-name>/; the deploy workflow sets BASE_PATH.
export default defineConfig({
  plugins: [sveltekit({ adapter: adapter(), paths: { base: process.env.BASE_PATH ?? '' } })]
});
