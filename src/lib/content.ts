import { type CollectionEntry, getCollection } from "astro:content";

import { site } from "@/site.config";

export type Post = CollectionEntry<"posts">;

/** Newest first. Drafts show in `astro dev` and nowhere in a build. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection("posts", (post) => import.meta.env.DEV || !post.data.draft);
	return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const postHref = (post: Post) => `/blog/${post.id}`;
export const tagHref = (tag: string) => `/tags/${tag}`;

const dateFormat = new Intl.DateTimeFormat(site.dateLocale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
export const formatDate = (date: Date) => dateFormat.format(date);

/**
 * The list excerpt: the first paragraph of the body, markdown stripped, cut
 * at `site.blog.excerptLength` characters.
 */
export function excerpt(post: Post): string {
	const paragraph =
		(post.body ?? "")
			.split(/\n\s*\n/)
			.map((block) => block.trim())
			.find((block) => block && !/^(#|!\[|\[|<|>|-|\d+\.|```|\|)/.test(block)) ?? post.data.description;
	const text = paragraph
		.replace(/!\[[^\]]*\]\([^)]*\)/g, "")
		.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
		.replace(/[*_`]/g, "")
		.replace(/\s+/g, " ")
		.trim();
	const max = site.blog.excerptLength;
	return text.length > max ? `${text.slice(0, max)}…` : text;
}
