// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
	site: "https://www.jw-albert.tw",
	i18n: {
		locales: ["en", "zh"],
		defaultLocale: "en",
		routing: {
			prefixDefaultLocale: false,
			fallbackType: "rewrite",
		},
		fallback: {
			zh: "en",
		},
	},
	markdown: {
		shikiConfig: {
			themes: { light: "github-light", dark: "github-dark" },
		},
	},
	integrations: [mdx(), sitemap(), react()],
	// Tailwind only styles the map components; see src/components/travel-map.css.
	vite: { plugins: [tailwindcss()] },
	adapter: cloudflare({
		platformProxy: {
			enabled: true,
		},
	}),
});
