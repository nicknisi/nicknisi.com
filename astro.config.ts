import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import { readFileSync } from 'fs';
import astroExpressiveCode from 'astro-expressive-code';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';

// https://astro.build/config
import mdx from '@astrojs/mdx';
import tailwind from '@tailwindcss/vite';
// https://astro.build/config
export default defineConfig({
	site: 'https://nicknisi.com',

	server: {
		port: 8080,
	},

	prefetch: true,

	// Keep Astro 6's HTML-aware whitespace; v7's 'jsx' default glues inline elements together.
	compressHTML: true,

	image: {
		domains: ['img.youtube.com', 'vimeo.com'],
		layout: 'constrained',
	},

	experimental: {},

	integrations: [
		astroExpressiveCode({
			defaultProps: {
				showLineNumbers: false,
			},
			themes: ['tokyo-night', 'github-light'],
			plugins: [pluginLineNumbers(), pluginCollapsibleSections()],
		}),
		icon(),
		react(),
		mdx(),
		sitemap({
			filter: page =>
				!['https://nicknisi.com/resume', 'https://nicknisi.com/tokens'].some(p => page === p || page === p + '/'),
		}),
	],

	markdown: {},

	redirects: {
		// redirects for RSS feed
		'/feed/feed.xml': '/rss.xml',

		// simpler talk redirects for sharing
		'/state-talk': '/speaking/componentizing-application-state',
		'/compiler-talk': '/speaking/unleashing-the-typescript-compiler',
		'/talks/componentizing-application-state': '/speaking/componentizing-application-state',
		'/talks/unleashing-the-typescript-compiler': '/speaking/unleashing-the-typescript-compiler',
		'/talks/about-my-coworkers': '/speaking/about-my-coworkers',
		// rename /talks to /speaking
		'/talks': '/speaking',
		'/ai-engineering': '/workshops',
		'/ai-native-engineer': '/workshops',
	},

	vite: {
		plugins: [rawBuffer(), tailwind()],
		build: { minify: false },
	},

	output: 'static',
});

/**
 * Vite plugin to load raw buffer data from a file.
 * Exports as ArrayBuffer for universal compatibility.
 * @returns a Vite plugin object
 */
function rawBuffer() {
	return {
		name: 'vite-plugin-raw-buffer',
		transform(_: unknown, id: string) {
			if (id.endsWith('?buffer')) {
				const buffer = readFileSync(id.replace(/\?buffer$/, ''));
				// Export as ArrayBuffer (universal, no Node Buffer dependency)
				return {
					code: `export default new Uint8Array([${buffer.join(',')}]).buffer`,
					map: null,
				};
			}
			return undefined;
		},
	};
}
