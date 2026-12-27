import board from '#lib/assets/home/board.webp';
import coder from '#lib/assets/home/coder.webp';
import garage from '#lib/assets/home/garage.webp';
import headphones from '#lib/assets/home/headphones.webp';
import network from '#lib/assets/home/network.webp';
import tools from '#lib/assets/home/tools.webp';
import type { Slide } from '#lib/types.ts';

// PLACEHOLDERS: replace with real photos, at least 1920 px wide.
// They are shown in a single colour, so any photo fits. Avoid yellow: the text over it is hard to read.
export const slides: Slide[] = [
	{ photo: headphones, color: 'blue' },
	{ photo: garage, color: 'red' },
	{ photo: board, color: 'green' },
	{ photo: coder, color: 'pink' },
	{ photo: tools, color: 'blue' },
	{ photo: network, color: 'red' }
];
