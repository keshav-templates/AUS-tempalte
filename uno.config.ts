import presetIcons from "@unocss/preset-icons";
import { defineConfig, presetWind4, presetWebFonts } from "unocss";

export default defineConfig({
	presets: [
		presetIcons({}),
		presetWind4(),
		presetWebFonts({
			provider: "none",
			fonts: {
				serif: "var(--font-astro-serif)",
			},
		}),
	],
});
