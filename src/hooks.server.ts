import type { Handle } from '@sveltejs/kit/hooks';
import { langFromPath } from '#lib/i18n/index.ts';

/** Fills in `<html lang>` in app.html. */
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', langFromPath(event.url.pathname))
	});
