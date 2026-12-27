import { href } from '#lib/href.ts';
import { defaultLang, langs } from '#lib/i18n/index.ts';
import { getPosts, getProjects } from '#lib/server/content.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

/** The list of pages for search engines, each with its versions in other languages. */
export const GET: RequestHandler = ({ url }) => {
	const pages: string[][] = [
		[],
		['projects'],
		...getProjects(defaultLang).map(({ slug }) => ['projects', slug]),
		['blog'],
		...getPosts(defaultLang).map(({ slug }) => ['blog', slug]),
		['about']
	];

	const entries = pages.flatMap((page) => {
		const versions = langs.map((lang) => ({ lang, address: new URL(href(lang, ...page), url).href }));
		const links = versions.map(
			({ lang, address }) =>
				`\t\t<xhtml:link rel="alternate" hreflang="${lang}" href="${address}"/>\n`
		);
		return versions.map(
			({ address }) => `\t<url>\n\t\t<loc>${address}</loc>\n${links.join('')}\t</url>\n`
		);
	});

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n` +
			`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
			`${entries.join('')}</urlset>\n`,
		{ headers: { 'content-type': 'application/xml' } }
	);
};
