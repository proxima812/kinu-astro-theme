import type { APIContext } from "astro";

import { site } from "@/site.config";

/**
 * robots.txt is generated rather than static so the sitemap URL always matches
 * the domain the site was built for.
 */
export function GET(context: APIContext) {
	const origin = (context.site ?? new URL(site.url)).href.replace(/\/$/, "");
	const disallowAll = site.seo.robots.includes("noindex");

	const body = [
		"User-agent: *",
		disallowAll ? "Disallow: /" : "Allow: /",
		"",
		`Sitemap: ${origin}/sitemap-index.xml`,
		"",
	].join("\n");

	return new Response(body, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}
