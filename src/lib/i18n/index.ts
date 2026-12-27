import { en, type Messages } from './en.ts';
import { es } from './es.ts';

export const langs = ['en', 'es'] as const;
export type Lang = (typeof langs)[number];
/** A value written once per language. */
export type Localized<T = string> = Record<Lang, T>;

export const defaultLang: Lang = 'en';
export const langNames: Localized = { en: 'English', es: 'Español' };
export const messages: Localized<Messages> = { en, es };

/** Where the visitor's chosen language is remembered in localStorage. */
export const langStorageKey = 'lang';

export function isLang(value: unknown): value is Lang {
	return langs.includes(value as Lang);
}

export function langFromPath(pathname: string): Lang {
	return pathname.split('/').find(isLang) ?? defaultLang;
}

/** First supported language among the preferences ("es-AR" counts as "es"), or English. */
export function pickLang(preferences: readonly string[]): Lang {
	return preferences.map((p) => p.toLowerCase().split('-')[0]).find(isLang) ?? defaultLang;
}

/** "December 2026", "Diciembre de 2026" */
export function formatMonth(date: string, lang: Lang): string {
	const month = new Intl.DateTimeFormat(lang, {
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(date));
	return month[0].toUpperCase() + month.slice(1);
}

/** "4 minutes", "4 minutos" */
export function formatMinutes(minutes: number, lang: Lang): string {
	return new Intl.NumberFormat(lang, {
		style: 'unit',
		unit: 'minute',
		unitDisplay: 'long'
	}).format(minutes);
}

export function formatDate(date: string, lang: Lang): string {
	return new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(
		new Date(date)
	);
}
