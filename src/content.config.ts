import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

import { tagIds } from "./data/tags";

/**
 * Everything written for the site, as files on disk. Adding a file is all it
 * takes. A misspelt tag fails the build with the file name instead of
 * shipping a broken filter.
 */
const posts = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
	schema: z.object({
		title: z.string(),
		/** One or two sentences for meta tags and the feed. The list excerpt is the first paragraph. */
		description: z.string(),
		date: z.coerce.date(),
		updated: z.coerce.date().optional(),
		/** Keys from src/data/tags.ts. */
		tags: z.array(z.enum(tagIds)).default([]),
		/** Social image, path under /public. Falls back to the site default. */
		ogImage: z.string().optional(),
		draft: z.boolean().default(false),
	}),
});

/** Plain pages with their own route: about, newsletter. */
const pages = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/pages" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		/** Optional picture under the heading, path under /public. */
		image: z.string().optional(),
		imageAlt: z.string().default(""),
	}),
});

export const collections = { posts, pages };
