/**
 * Tags. The key is what a post lists in `tags:`; `label` is shown on the chip
 * and the filter, `color` is a traditional Japanese colour name from
 * `src/styles/global.css` (`--tag-<color>-bg` / `--tag-<color>-ink`).
 * Adding a tag here is all it takes: its filter page is built from this list.
 */
export const tagColors = ["ai", "beni", "asagi", "yamabuki", "wakatake", "fuji", "kaki", "sakura"] as const;
export type TagColor = (typeof tagColors)[number];

export const tags = {
	dye: { label: "染め", color: "ai" },
	pattern: { label: "文様", color: "asagi" },
	making: { label: "仕立て", color: "kaki" },
	collection: { label: "コレクション", color: "fuji" },
	cloth: { label: "布", color: "wakatake" },
	atelier: { label: "アトリエ", color: "sakura" },
	notes: { label: "覚え書き", color: "yamabuki" },
} satisfies Record<string, { label: string; color: TagColor }>;

export type TagId = keyof typeof tags;
export const tagIds = Object.keys(tags) as [TagId, ...TagId[]];
