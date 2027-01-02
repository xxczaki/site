import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://www.xxczaki.com',
	integrations: [sitemap()],
	fonts: [
		{
			// Whyte with an axis for its ink traps.
			name: 'Whyte Plus',
			cssVariable: '--font-whyte-plus',
			provider: fontProviders.local(),
			// With "swap", the whole page would jump when the font arrives.
			display: 'block',
			fallbacks: [],
			options: {
				variants: [
					{
						src: ['./src/fonts/ABCWhytePlusVariableEdu.woff2'],
						weight: '500',
						style: 'normal',
					},
				],
			},
		},
	],
	// The styles are smaller than what a request for them would cost.
	build: { inlineStylesheets: 'always' },
	security: {
		csp: true,
	},
});
