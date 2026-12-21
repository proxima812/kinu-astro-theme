/** Every interface string on the site. The `.astro` files hold no copy. */
export const ui = {
	skip: "本文へ移動",
	menu: "メニュー",
	themeToggle: "表示の明暗を切り替える",
	home: { heading: "記事", more: "すべての記事を見る" },
	blog: {
		title: "記事一覧",
		description: "アトリエ日誌のすべての記事。タグで絞り込めます。",
		all: "すべて",
		filterLabel: "タグで絞り込む",
		tagTitle: (label: string) => `「${label}」の記事`,
		tagDescription: (label: string) => `タグ「${label}」がついた記事の一覧。`,
		empty: "まだ記事はありません。",
	},
	post: {
		separator: "•",
		toc: "目次",
		/** Label of the scroll box around a table, for screen readers. */
		table: "表（横にスクロールできます）",
		figure: "図",
		updated: "更新",
	},
	newsletter: {
		title: "便り",
		description: "新しい記事が出たら、メールでお知らせします。月に一、二通ほど。",
		lead: "新しい記事をメールで受け取る。",
		label: "メールアドレス",
		placeholder: "you@example.com",
		submit: "登録する",
		done: "ありがとうございます。確認のメールをお送りしました。",
		demo: "デモ表示です。送信先は site.config.ts の forms.newsletter.action で設定します。",
	},
	notFound: {
		title: "ページが見つかりません",
		text: "お探しのページは移動したか、まだ縫い上がっていないようです。",
		back: "トップへ戻る",
	},
	feed: { title: "kinu の新着記事" },
};
