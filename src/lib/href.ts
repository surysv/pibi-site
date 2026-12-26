import { resolve } from '$app/paths';
import type { PathnameWithSearchOrHash } from '$app/types';
import type { Lang } from '#lib/i18n/index.ts';

/** Internal link: href('es', 'blog', 'hello') gives /es/blog/hello/ */
export function href(lang: Lang, ...segments: string[]): string {
	// The build follows every link and fails on broken ones, so the cast is safe.
	return resolve<PathnameWithSearchOrHash>(`${[lang, ...segments].join('/')}/` as PathnameWithSearchOrHash);
}
