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

/**
 * Brand colours that photos can be shown in. Not yellow: the text over it, on its negative,
 * would be hard to read.
 */
export type PhotoColor = 'blue' | 'red' | 'green' | 'pink';

/** One photo of the home page */
export interface Slide {
	photo: string;
	color: PhotoColor;
}

/** src/content/projects/<slug>/meta.json */
export interface ProjectMeta {
	date: string;
	status: 'active' | 'finished' | 'paused';
	/** Colour of its photo: the file photo.webp, .jpg or .png next to meta.json. */
	color: PhotoColor;
	/** Address of the project's own website, if it has one. */
	website?: string;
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
export type Project = Entry<ProjectMeta> & { photo?: string };
export type Post = Entry<PostMeta>;
