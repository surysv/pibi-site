import type { Lang, Localized } from '#lib/i18n/index.ts';

export interface Link {
	label: string;
	url: string;
}

export interface Member {
	/** Used to refer to this member from projects and posts. */
	id: string;
	name: string;
	role: Localized;
	bio: Localized;
	links: Link[];
}

/** One photo of the home page */
export interface Slide {
	photo: string;
	/** Brand colour the photo is shown in. */
	color: 'blue' | 'red' | 'green' | 'pink';
}

/** src/content/projects/<slug>/meta.json */
export interface ProjectMeta {
	date: string;
	status: 'active' | 'finished' | 'paused';
	/** Shown on the home page. */
	featured?: boolean;
	/** Member ids. */
	members: string[];
	tags?: string[];
	links?: Link[];
}

/** src/content/posts/<slug>/meta.json */
export interface PostMeta {
	date: string;
	/** Member id. */
	author: string;
	tags?: string[];
}

/** Frontmatter of each en.md and es.md */
export interface Text {
	title: string;
	summary: string;
}

/** One project or post, in one language. */
export type Entry<Meta> = Meta & Text & { slug: string; lang: Lang };
export type Project = Entry<ProjectMeta>;
export type Post = Entry<PostMeta>;
