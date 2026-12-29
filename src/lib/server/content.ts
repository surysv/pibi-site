/**
 * Reads everything in src/content. Mistakes such as a missing translation
 * or an unknown member stop the build with a message naming the file.
 */
import type { DocumentText } from 'mdsvex';
import type { Picture } from '@sveltejs/enhanced-img';
import { highlights } from '../../content/home.ts';
import { members } from '../../content/members.ts';
import { langs, type Lang } from '#lib/i18n/index.ts';
import type { Entry, Member, PhotoColor, PostMeta, Project, ProjectMeta, Text } from '#lib/types.ts';

type Files<T> = Record<string, T>;

/** A calm pace; most adults read a little faster. */
const wordsPerMinute = 200;

function load<Meta extends { date: string }>(
	folder: string,
	metas: Files<Meta>,
	texts: Files<Partial<Text> | undefined>,
	bodies: Files<DocumentText>,
	memberIds: (meta: Meta) => string[]
): Entry<Meta>[] {
	const root = `/src/content/${folder}`;
	const slugs = new Set(
		[...Object.keys(metas), ...Object.keys(texts)].map((path) => path.split('/').at(-2)!)
	);

	return [...slugs]
		.flatMap((slug) => {
			const dir = `${root}/${slug}`;
			const meta = metas[`${dir}/meta.json`];
			if (!meta) throw new Error(`${dir}/meta.json is missing`);
			if (Number.isNaN(Date.parse(meta.date))) {
				throw new Error(`${dir}/meta.json needs a "date" like 2026-01-31`);
			}
			for (const id of memberIds(meta)) {
				if (!members.some((m) => m.id === id)) {
					throw new Error(`${dir}/meta.json names an unknown member: ${id}`);
				}
			}
			return langs.map((lang) => {
				const { title, summary } = texts[`${dir}/${lang}.md`] ?? {};
				if (!title || !summary) {
					throw new Error(`${dir}/${lang}.md must exist and have a title and a summary`);
				}
				const body = bodies[`${dir}/${lang}.md`];
				const sections = body.sections.flatMap(({ id, heading, depth }) =>
					id && depth === 2 ? [{ id, title: heading }] : []
				);
				const words = body.text.split(/\s+/).filter(Boolean).length;
				const minutes = Math.max(1, Math.round(words / wordsPerMinute));
				return { ...meta, title, summary, slug, lang, sections, minutes };
			});
		})
		.sort((a, b) => b.date.localeCompare(a.date));
}

const photoColors: PhotoColor[] = ['blue', 'red', 'green', 'pink'];

// The build makes these copies of each photo, and the browser picks one: see TintedPhoto.svelte.
// Vite needs the options written out in both places.
const photos: Files<Picture> = import.meta.glob('/src/content/projects/*/photo.{webp,jpg,png}', {
	eager: true,
	query: '?enhanced&w=640;1080;1600;2560&format=avif;webp',
	import: 'default'
});
const homePhotos: Files<Picture> = import.meta.glob('/src/lib/assets/home/*.{webp,jpg,png}', {
	eager: true,
	query: '?enhanced&w=640;1080;1600;2560&format=avif;webp',
	import: 'default'
});
const tinyPhotos: Files<string> = import.meta.glob(
	['/src/content/projects/*/photo.{webp,jpg,png}', '/src/lib/assets/home/*.{webp,jpg,png}'],
	{ eager: true, query: '?w=24&format=webp&quality=50&inline', import: 'default' }
);

const projects: Project[] = load<ProjectMeta>(
	'projects',
	import.meta.glob('/src/content/projects/*/meta.json', { eager: true, import: 'default' }),
	import.meta.glob('/src/content/projects/*/*.md', {
		eager: true,
		query: '?metadata',
		import: 'metadata'
	}),
	import.meta.glob('/src/content/projects/*/*.md', { eager: true, query: '?text', import: 'default' }),
	(meta) => meta.members ?? []
).map((project) => {
	const dir = `/src/content/projects/${project.slug}`;
	if (!photoColors.includes(project.color)) {
		throw new Error(`${dir}/meta.json needs a "color": ${photoColors.join(', ')}`);
	}
	const photo = Object.keys(photos).find((path) => path.startsWith(`${dir}/`));
	return { ...project, photo: photo ? { picture: photos[photo], tiny: tinyPhotos[photo] } : undefined };
});

const posts = load<PostMeta>(
	'posts',
	import.meta.glob('/src/content/posts/*/meta.json', { eager: true, import: 'default' }),
	import.meta.glob('/src/content/posts/*/*.md', {
		eager: true,
		query: '?metadata',
		import: 'metadata'
	}),
	import.meta.glob('/src/content/posts/*/*.md', { eager: true, query: '?text', import: 'default' }),
	(meta) => [meta.author]
);

/** Newest first. */
export const getProjects = (lang: Lang) => projects.filter((p) => p.lang === lang);
export const getPosts = (lang: Lang) => posts.filter((p) => p.lang === lang);
/** The slideshow of the home page, with what each slide needs from its project or post. */
export const getHighlights = (lang: Lang) =>
	highlights.map(({ show, photo, color }) => {
		const [kind, slug] = show.split('/') as ['projects' | 'blog', string];
		const project = getProjects(lang).find((p) => kind === 'projects' && p.slug === slug);
		const entry = project ?? getPosts(lang).find((p) => kind === 'blog' && p.slug === slug);
		if (!entry) throw new Error(`src/content/home.ts shows something that does not exist: ${show}`);

		const path = `/src/lib/assets/home/${photo}`;
		if (photo && !homePhotos[path]) {
			throw new Error(`src/content/home.ts names a missing photo: ${photo}`);
		}
		return {
			kind,
			slug,
			title: entry.title,
			summary: entry.summary,
			website: project?.website,
			color: color ?? project?.color ?? 'blue',
			photo: photo ? { picture: homePhotos[path], tiny: tinyPhotos[path] } : project?.photo,
			/** The original, from the root of the project. */
			file: photo ? path.slice(1) : project && getProjectPhotoPath(slug)
		};
	});
/** Where its original photo is, from the root of the project. */
export const getProjectPhotoPath = (slug: string) =>
	Object.keys(photos)
		.find((path) => path.startsWith(`/src/content/projects/${slug}/`))
		?.slice(1);
export const getMembers = (): Member[] => members;
export const getMember = (id: string) => members.find((m) => m.id === id);

/** The one after this in the list, or the first after the last. Undefined if there is no other. */
export function getNext<T extends { slug: string; title: string }>(list: T[], slug: string) {
	const next = list[(list.findIndex((entry) => entry.slug === slug) + 1) % list.length];
	return next.slug === slug ? undefined : { slug: next.slug, title: next.title };
}
