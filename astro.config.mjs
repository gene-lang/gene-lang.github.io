// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://gene-lang.github.io',
	markdown: {
		// Gene's code blocks are not a Shiki grammar; render them as plain
		// code instead of warning on every example.
		syntaxHighlight: { type: 'shiki', excludeLangs: ['gene'] },
	},
});
