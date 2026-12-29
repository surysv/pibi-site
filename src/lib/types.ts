import type { Picture } from '@sveltejs/enhanced-img';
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
 * A piece of the sentence of the About page: plain text, the names of all the members, or a
 * coloured word that leads somewhere.
 */
export type SentencePart =
	| string
	| { members: true }
	| { text: string; to: 'blog' | 'contact' | `projects/${string}` };

/** A question of the About page. Links can point at its id. */
export interface Question {
	id: string;
	question: string;
	answer: string;
}

/**
 * Brand colours that photos can be shown in. Not yellow: the text over it, on its negative,
 * would be hard to read.
 */
export type PhotoColor = 'blue' | 'red' | 'green' | 'pink';

/** A photo that is ready to show: see TintedPhoto.svelte. */
export interface Photo {
	/** Copies in several sizes and formats. */
	picture: Picture;
	/** A copy of a few pixels, as text inside the page, to show while the real one loads. */
	tiny: string;
}

/** One slide of the home page */
export interface Highlight {
	/** A project or a post, by the name of its folder. */
	show: `projects/${string}` | `blog/${string}`;
	/** Name of a file in src/lib/assets/home. Without it, projects show their own photo. */
	photo?: string;
	/** Without it, projects use their own colour, and posts use blue. */
	color?: PhotoColor;
}

/** src/content/projects/<slug>/meta.json */
export interface ProjectMeta {
	date: string;
	status: 'active' | 'finished' | 'paused';
	/** Colour of its photo: the file photo.webp, .jpg or .png next to meta.json. */
	color: PhotoColor;
	/** Address of the project's own website, if it has one. */
	website?: string;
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
export type Entry<Meta> = Meta &
	Text & {
		slug: string;
		lang: Lang;
		/** Its "##" headings. */
		sections: { id: string; title: string }[];
		/** Reading time. */
		minutes: number;
	};
export type Project = Entry<ProjectMeta> & { photo?: Photo };
export type Post = Entry<PostMeta>;
