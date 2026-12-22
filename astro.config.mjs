// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import expressiveCode from 'astro-expressive-code';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { remarkMermaid } from './src/plugins/remark-mermaid.mjs';
import { remarkReadingTime } from './src/plugins/remark-reading-time.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://emibarrod.com',
	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [
		expressiveCode({
			themes: ['github-light', 'github-dark-default'],
			themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
			styleOverrides: {
				borderRadius: '0.5rem',
				codeFontFamily: "var(--font-mono, 'JetBrains Mono Variable', ui-monospace, monospace)",
				codeFontSize: '0.875rem',
				uiFontFamily: "var(--font-sans, 'Inter Variable', system-ui, sans-serif)",
			},
		}),
		mdx(),
		sitemap(),
	],
	markdown: {
		remarkPlugins: [remarkReadingTime, remarkMermaid, remarkMath],
		rehypePlugins: [rehypeKatex],
	},
});
