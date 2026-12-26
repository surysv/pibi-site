import type { Member } from '#lib/types.ts';

// PLACEHOLDERS: replace with the real members.
export const members: Member[] = [1, 2, 3].map((n) => ({
	id: `member-${n}`,
	name: `Member ${n}`,
	role: { en: 'Role goes here', es: 'Aquí va el rol' },
	bio: {
		en: 'A short introduction goes here.',
		es: 'Aquí va una breve presentación.'
	},
	links: []
}));
