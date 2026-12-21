/**
 * Kinu: single source of truth for the whole site.
 *
 * Identity, domain, SEO defaults, navigation, footer, forms and analytics live
 * here. Interface strings (all Japanese) live in `src/data/ui.ts`, tags and
 * their colours in `src/data/tags.ts`, and the writing in `src/content/`.
 *
 * Nothing here is read in the browser. It is inlined at build time.
 */

export type NavLink = { label: string; href: string };

export const site = {
	/* ------------------------------------------------------------- identity */
	/** The header title. Lower case on purpose: it reads like a signature. */
	name: "kinu",
	/** The single character inside the red seal next to the title. */
	seal: "絹",
	/** The person who writes the blog: byline, JSON-LD and the feed. */
	author: "白石 紬",
	email: "hello@example.com",
	/** No trailing slash. Override per deploy with the SITE_URL env var. */
	url: "https://kinu.example.com",

	/* ------------------------------------------------------------- language */
	lang: "ja",
	locale: "ja_JP",
	/** Dates are formatted with this locale (Intl.DateTimeFormat). */
	dateLocale: "ja-JP",

	/* ------------------------------------------------------------------ seo */
	seo: {
		title: "kinu | 白石 紬のアトリエ日誌",
		/** `%s` is replaced with the page title. */
		titleTemplate: "%s | kinu",
		description: "服飾デザイナー白石紬のアトリエ日誌。藍染め、文様、型紙のない服づくりについて。",
		/** Path under /public, or an absolute URL. 1200x630. */
		ogImage: "/og.png",
		ogImageAlt: "生成りの紙に藍と紅がにじむ抽象画",
		/** Leave "" to omit the tag. */
		twitterSite: "",
		robots: "index, follow",
		verification: { google: "", bing: "", yandex: "" },
	},

	/** localStorage key for the reader's light/dark choice. */
	themeStorageKey: "kinu-theme",

	/* ----------------------------------------------------------- navigation */
	nav: [
		{ label: "このブログについて", href: "/about" },
		{ label: "記事一覧", href: "/blog" },
		{ label: "便り", href: "/newsletter" },
	] satisfies NavLink[],

	/* --------------------------------------------------------------- footer */
	footer: {
		/** First column: one or two lines about the blog. */
		about: "布と色と、手の仕事について。東京・蔵前のアトリエから。",
		/** Third column, set vertically. "\n" starts a new column. Leave "" to drop it. */
		verse: "布はゆっくりと、\nその人の形になる",
	},
	socials: [
		{ label: "Instagram", handle: "kinu.atelier", href: "https://www.instagram.com/", icon: "instagram" },
		{ label: "X", handle: "kinu_atelier", href: "https://x.com/", icon: "x" },
		{ label: "RSS", handle: "RSS", href: "/rss.xml", icon: "rss" },
	],

	/* ---------------------------------------------------------------- forms */
	/** Empty `action` means demo mode: the form confirms without sending. */
	forms: {
		newsletter: { action: "", emailField: "email" },
	},

	/* ------------------------------------------------------------ analytics */
	analytics: {
		plausibleDomain: "",
		plausibleSrc: "https://plausible.io/js/script.js",
		umamiId: "",
		umamiSrc: "https://cloud.umami.is/script.js",
		gaId: "",
	},

	blog: {
		/** Posts on the home page; the rest are on /blog/. */
		homeCount: 8,
		/** Characters in a list excerpt before "…". */
		excerptLength: 90,
		/** Show the newsletter box under every post. */
		newsletterUnderPosts: true,
		rssLimit: 30,
	},
};

export type Site = typeof site;
