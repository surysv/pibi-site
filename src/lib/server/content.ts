/**
 * Reads everything in src/content. Mistakes such as a missing translation
 * or an unknown member stop the build with a message naming the file.
 */
import { members } from '../../content/members.ts';
import { langs, type Lang } from '#lib/i18n/index.ts';
import type { Entry, Member, PhotoColor, PostMeta, Project, ProjectMeta, Text } from '#lib/types.ts';

type Files<T> = Record<string, T>;

function load<Meta extends { date: string }>(
	folder: string,
	metas: Files<Meta>,
	texts: Files<Partial<Text> | undefined>,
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
				return { ...meta, title, summary, slug, lang };
			});
		})
		.sort((a, b) => b.date.localeCompare(a.date));
}

const photoColors: PhotoColor[] = ['blue', 'red', 'green', 'pink'];
const photos: Files<string> = import.meta.glob('/src/content/projects/*/photo.{webp,jpg,png}', {
	eager: true,
	query: '?url',
	import: 'default'
});

const projects: Project[] = load<ProjectMeta>(
	'projects',
	import.meta.glob('/src/content/projects/*/meta.json', { eager: true, import: 'default' }),
	import.meta.glob('/src/content/projects/*/*.md', {
		eager: true,
		query: '?metadata',
		import: 'metadata'
	}),
	(meta) => meta.members ?? []
).map((project) => {
	const dir = `/src/content/projects/${project.slug}`;
	if (!photoColors.includes(project.color)) {
		throw new Error(`${dir}/meta.json needs a "color": ${photoColors.join(', ')}`);
	}
	const photo = Object.keys(photos).find((path) => path.startsWith(`${dir}/`));
	return { ...project, photo: photo && photos[photo] };
});

const posts = load<PostMeta>(
	'posts',
	import.meta.glob('/src/content/posts/*/meta.json', { eager: true, import: 'default' }),
	import.meta.glob('/src/content/posts/*/*.md', {
		eager: true,
		query: '?metadata',
		import: 'metadata'
	}),
	(meta) => [meta.author]
);

/** Newest first. */
export const getProjects = (lang: Lang) => projects.filter((p) => p.lang === lang);
export const getPosts = (lang: Lang) => posts.filter((p) => p.lang === lang);
export const getMembers = (): Member[] => members;
export const getMember = (id: string) => members.find((m) => m.id === id);
