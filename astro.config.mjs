// @ts-check
import { defineConfig } from "astro/config";
import Unocss from "@unocss/astro";

import svelte from "@astrojs/svelte";

// https://astro.build/config
export default defineConfig({
    integrations: [Unocss(), svelte()],
});