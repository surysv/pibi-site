/**
 * Draws the image that shows when someone shares a link: a title selected over a photo or a
 * colour, as on the site. It only runs while building, and in `npm run dev`.
 */
import sharp from 'sharp';
import type { PhotoColor } from '#lib/types.ts';

/** The size that social networks recommend. */
const width = 1200;
const height = 630;
const margin = 60;

/** The same as in app.css. */
const colors: Record<PhotoColor, string> = {
	blue: '#1c4eed',
	red: '#ed1a39',
	green: '#00a651',
	pink: '#ff59ae'
};

/** Paths start at the root of the project. This copy is for the images only: they cannot use the web font. */
const fontfile = 'src/lib/assets/fonts/noto-sans-black.ttf';

function write(text: string, size: number) {
	const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
	return sharp({
		text: {
			text: `<span foreground="white" letter_spacing="${Math.round(size * -20)}">${safe}</span>`,
			font: `Noto Sans Black ${size}`,
			fontfile,
			width: width - 2 * margin,
			dpi: 72,
			rgba: true,
			wrap: 'word'
		}
	})
		.png()
		.toBuffer({ resolveWithObject: true });
}

/** The largest size at which the title takes three lines or less and fits the width. */
async function writeTitle(title: string) {
	for (let size = 112; ; size -= 8) {
		const text = await write(title, size);
		const fits = text.info.height < size * 3.9 && text.info.width <= width - 2 * margin;
		if (fits || size <= 40) return text;
	}
}

interface Options {
	title: string;
	color: PhotoColor;
	/** Path of a photo. Without it, only the colour shows. */
	photo?: string;
}

export async function drawPreview({ title, color, photo }: Options): Promise<Uint8Array> {
	const plain = { create: { width, height, channels: 3 as const, background: colors[color] } };
	let base = sharp(plain);
	if (photo) {
		// The same steps as in TintedPhoto.svelte: grey, more contrast, lighter, times the colour
		const grey = await sharp(photo)
			.rotate()
			.resize(width, height, { fit: 'cover' })
			.greyscale()
			.linear(1.375, -16)
			.toColourspace('srgb')
			.png()
			.toBuffer();
		base = base.composite([{ input: grey, blend: 'multiply' }]);
	}

	const brand = await write('PIBI', 56);
	const text = await writeTitle(title);
	const top = height - margin - text.info.height;
	const pad = 16;

	const painted = await base.png().toBuffer();
	return sharp(painted)
		.composite([
			{ input: brand.data, left: margin, top: margin },
			{ input: text.data, left: margin, top },
			// The selection: white in "difference" mode turns what is below into its negative.
			{
				input: {
					create: {
						width: Math.min(text.info.width + 2 * pad, width - margin + pad),
						height: text.info.height + 2 * pad,
						channels: 3,
						background: '#fff'
					}
				},
				left: margin - pad,
				top: top - pad,
				blend: 'difference'
			}
		])
		.jpeg({ quality: 82 })
		.toBuffer();
}
