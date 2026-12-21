/**
 * The three things the post page does to the rendered markdown, in one pass:
 *
 * 1. Every h2–h6 gets an id (Japanese text kept as is) and a "#" link that
 *    shows on hover, so any section can be linked to.
 * 2. A paragraph that holds only `[目次]` becomes a contents list of the
 *    post's h2 headings.
 * 3. Tables are wrapped in a box that scrolls sideways on narrow screens.
 * 4. An image with a title, `![alt](/art/x.webp "caption")`, alone in its
 *    paragraph, becomes a <figure> with a numbered caption ("図 1.").
 *    Images under /public also get their width and height, so nothing jumps.
 *    Only PNG and WebP headers are read; give other formats their size by hand.
 *
 * No dependencies: the tree is walked by hand.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { ui } from "../data/ui";

type Node = {
	type: string;
	tagName?: string;
	value?: string;
	properties?: Record<string, unknown>;
	children?: Node[];
};

const TOC_MARKER = "[目次]";
const headingTags = new Set(["h2", "h3", "h4", "h5", "h6"]);

const textOf = (node: Node): string =>
	node.type === "text" ? (node.value ?? "") : (node.children ?? []).map(textOf).join("");

const element = (tagName: string, properties: Record<string, unknown>, children: Node[]): Node => ({
	type: "element",
	tagName,
	properties,
	children,
});
const text = (value: string): Node => ({ type: "text", value });

function slugger() {
	const seen = new Map<string, number>();
	return (value: string) => {
		const base =
			value
				.trim()
				.toLowerCase()
				.replace(/\s+/g, "-")
				.replace(/[^\p{L}\p{N}\-ー]/gu, "") || "section";
		const count = seen.get(base) ?? 0;
		seen.set(base, count + 1);
		return count ? `${base}-${count}` : base;
	};
}

const meaningful = (node: Node) => !(node.type === "text" && !node.value?.trim());

/** Width and height of a PNG or WebP under /public, read from the file header. */
function imageSize(src: string): { width: number; height: number } | undefined {
	if (!src.startsWith("/")) return undefined;
	const file = path.join(process.cwd(), "public", src);
	if (!existsSync(file)) return undefined;
	const head = readFileSync(file).subarray(0, 32);
	if (head.toString("ascii", 1, 4) === "PNG") return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
	if (head.toString("ascii", 8, 12) !== "WEBP") return undefined;
	const chunk = head.toString("ascii", 12, 16);
	if (chunk === "VP8X") return { width: 1 + head.readUIntLE(24, 3), height: 1 + head.readUIntLE(27, 3) };
	if (chunk === "VP8 ") return { width: head.readUInt16LE(26) & 0x3fff, height: head.readUInt16LE(28) & 0x3fff };
	if (chunk === "VP8L") {
		const bits = head.readUInt32LE(21);
		return { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) };
	}
	return undefined;
}

export function rehypeKinu() {
	return (tree: Node) => {
		const slug = slugger();
		const headings: { id: string; label: string }[] = [];
		const images: Node[] = [];

		const walk = (node: Node) => {
			const children = node.children ?? [];
			for (let index = 0; index < children.length; index++) {
				const child = children[index];
				if (child.type !== "element") continue;

				if (child.tagName && headingTags.has(child.tagName)) {
					const label = textOf(child).trim();
					const id = String(child.properties?.id ?? slug(label));
					child.properties = { ...child.properties, id };
					if (child.tagName === "h2") headings.push({ id, label });
					child.children = [
						...(child.children ?? []),
						element("a", { href: `#${id}`, className: ["heading-anchor"], ariaLabel: `「${label}」へのリンク` }, [text("#")]),
					];
					continue;
				}

				if (child.tagName === "p") {
					const inner = (child.children ?? []).filter(meaningful);
					const only = inner.length === 1 ? inner[0] : undefined;
					if (only?.type === "element" && only.tagName === "img") {
						images.push(only);
						const caption = only.properties?.title;
						if (typeof caption === "string" && caption) {
							delete only.properties?.title;
							children[index] = element("figure", {}, [only, element("figcaption", { className: ["caption"] }, [text(caption)])]);
						}
						continue;
					}
				}

				if (child.tagName === "table") {
					children[index] = element("div", { className: ["table-scroll"], tabIndex: 0, role: "region", ariaLabel: ui.post.table }, [child]);
					continue;
				}

				if (child.tagName === "img") images.push(child);
				walk(child);
			}
		};
		walk(tree);

		const children = tree.children ?? [];
		const marker = children.findIndex((node) => node.tagName === "p" && textOf(node).trim() === TOC_MARKER);
		if (marker !== -1) {
			const id = slug(ui.post.toc);
			children.splice(
				marker,
				1,
				element("h2", { id, className: ["toc-heading"] }, [text(ui.post.toc), element("a", { href: `#${id}`, className: ["heading-anchor"], ariaLabel: `「${ui.post.toc}」へのリンク` }, [text("#")])]),
				text("\n"),
				element(
					"ul",
					{ className: ["toc"] },
					headings.map((heading) => element("li", {}, [element("a", { href: `#${heading.id}` }, [text(heading.label)])])),
				),
			);
		}

		images.forEach((image, index) => {
			const props = (image.properties ??= {});
			// The first picture is usually on screen at load; the rest wait.
			props.loading ??= index === 0 ? "eager" : "lazy";
			props.decoding ??= "async";
			const size = imageSize(String(props.src ?? ""));
			if (size && !props.width) Object.assign(props, size);
		});
	};
}
