import { resolve } from '$app/paths';
import type { Lang } from '#lib/i18n/index.ts';

/** Internal link: href('es', 'blog', 'hello') gives /es/blog/hello/ */
export function href(lang: Lang, ...segments: string[]): string {
	// The build follows every link and fails on broken ones, so the cast is safe.
	return resolve(`/${[lang, ...segments].join('/')}/` as '/');
}

/** The other way round: ['blog', 'hello'] for /es/blog/hello/ in Spanish. Empty for a home page. */
export function segmentsOf(pathname: string, lang: Lang): string[] {
	return pathname.split(`/${lang}/`).slice(1).join(`/${lang}/`).split('/').filter(Boolean);
}
