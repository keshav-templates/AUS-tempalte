// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import Unocss from "@unocss/astro";

import svelte from "@astrojs/svelte";

// https://astro.build/config
export default defineConfig({
	integrations: [Unocss(), svelte()],
	fonts: [
		{
			provider: fontProviders.fontshare(),
			name: "Boska",
			cssVariable: "--font-astro-serif",
			weights: [500],
		},
	],
});
