import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

import { rehypeKinu } from "./src/lib/rehype-kinu";
import { site } from "./src/site.config";

/**
 * `SITE_URL` wins over `site.url`, so the same source can be built against a
 * preview domain without editing the config.
 */
const origin = process.env.SITE_URL || site.url;

export default defineConfig({
	site: origin,
	trailingSlash: "never",
	integrations: [mdx(), sitemap({ filter: (page) => !page.includes("/404") })],
	markdown: {
		// Headings get "#" anchors, `[目次]` becomes a contents list, and an
		// image with a title becomes a numbered figure. See src/lib/rehype-kinu.ts.
		// The remark/rehype pipeline, because the plugin is a plain rehype one.
		processor: unified({ rehypePlugins: [rehypeKinu] }),
		shikiConfig: { theme: "github-dark-dimmed" },
	},
});
