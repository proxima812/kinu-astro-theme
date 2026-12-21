import rss from "@astrojs/rss";
import type { APIContext } from "astro";

import { tags } from "@/data/tags";
import { ui } from "@/data/ui";
import { getPosts, postHref } from "@/lib/content";
import { site } from "@/site.config";

export async function GET(context: APIContext) {
	const posts = (await getPosts()).filter((post) => !post.data.draft).slice(0, site.blog.rssLimit);

	return rss({
		title: ui.feed.title,
		description: site.seo.description,
		site: context.site ?? site.url,
		xmlns: { dc: "http://purl.org/dc/elements/1.1/" },
		customData: `<language>${site.lang}</language>`,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.date,
			link: postHref(post),
			categories: post.data.tags.map((id) => tags[id].label),
			customData: `<dc:creator><![CDATA[${site.author}]]></dc:creator>`,
		})),
	});
}
