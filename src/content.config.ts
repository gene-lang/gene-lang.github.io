import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const docs = defineCollection({
	loader: glob({
		pattern: '**/*.md',
		base: './src/content/docs',
		// The file path is already the site slug. Keep `~` escapes and case
		// distinctions that the default slugger would change.
		generateId: ({ entry }) => entry.replace(/\.md$/, ''),
	}),
});

export const collections = { docs };
