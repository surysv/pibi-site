import type { RequestHandler } from './$types';

/** Lets search engines read everything, and tells them where the list of pages is. */
export const GET: RequestHandler = ({ url }) =>
	new Response(`User-agent: *\nDisallow:\n\nSitemap: ${new URL('sitemap.xml', url).href}\n`);

export const prerender = true;
