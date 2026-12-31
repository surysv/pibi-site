/**
 * The loading screen, in two parts: `/` shows the logo while the home page is fetched, and the
 * home page then flies through the gap between the I and the B.
 *
 * These functions are written inside the pages by `inline`, so that they run before the app
 * loads. Because of that, they cannot use anything from outside themselves.
 */
export function inline<A extends unknown[]>(script: (...args: A) => void, ...args: A): string {
	const values = JSON.stringify(args).replaceAll('<', '\\u003c');
	return `<script>(${script})(...${values})</` + 'script>';
}

/**
 * Set by `/` for the home page: "you come from the loading screen". Its value is the logo itself,
 * because loading the file again would leave the screen empty for a moment.
 */
export const introKey = 'intro';

/**
 * `/`: uncovers the logo, then goes to the visitor's language. It has to come right after the
 * loading screen. The language is chosen in the same way as in `pickLang`.
 */
export function openSite(
	addresses: Record<string, string>,
	defaultLang: string,
	langKey: string,
	introKey: string
) {
	let saved = '';
	try {
		saved = localStorage.getItem(langKey) ?? '';
	} catch {
		// Storage can be blocked; use the browser's languages.
	}
	const lang = [saved, ...navigator.languages]
		.map((l) => l.toLowerCase().split('-')[0])
		.find((l) => Object.hasOwn(addresses, l));
	const address = addresses[lang ?? defaultLang];

	// Nobody is looking, or they prefer no movement.
	if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) {
		location.replace(address);
		return;
	}

	// Fetched during the animation, so that the page is ready when it ends.
	fetch(address)
		.then((response) => response.text())
		.catch(() => {});

	const logo = document.currentScript!.previousElementSibling!.querySelector('img')!;
	logo.style.clipPath = 'inset(100% 0 0 0)';
	let copy = logo.src;
	fetch(logo.src)
		.then((response) => response.blob())
		.then((blob) => {
			const reader = new FileReader();
			reader.onload = () => (copy = reader.result as string);
			reader.readAsDataURL(blob);
		})
		.catch(() => {});
	const reveal = async () => {
		await logo.decode().catch(() => {});
		await logo.animate({ clipPath: ['inset(100% 0 0 0)', 'inset(0)'] }, {
			duration: 300,
			easing: 'cubic-bezier(.5, 0, .3, 1)',
			fill: 'forwards'
		}).finished;
	};
	// A slow or paused animation must never keep anyone out.
	Promise.race([reveal(), new Promise((done) => setTimeout(done, 1200))]).then(() => {
		try {
			sessionStorage.setItem(introKey, copy);
		} catch {
			// The home page opens without the flight.
		}
		location.replace(address);
	});
}

/** Home page, in the head: shows the loading screen again, only for visitors who come from it. */
export function continueIntro(introKey: string) {
	try {
		const logo = sessionStorage.getItem(introKey);
		if (!logo) return;
		sessionStorage.removeItem(introKey);
		document.documentElement.classList.add('intro');
		document.documentElement.dataset.logo = logo;
	} catch {
		// Storage can be blocked; the page opens normally.
	}
}

/** Home page, right after the loading screen: opens the gap and flies through it. */
export function flyThrough() {
	const root = document.documentElement;
	if (!root.classList.contains('intro')) return;
	const screen = document.currentScript!.previousElementSibling as HTMLElement;
	const box = screen.firstElementChild as HTMLElement;
	const logo = box.querySelector('img')!;
	// Only set here, so that other visitors never download the logo.
	logo.src = root.dataset.logo!;
	delete root.dataset.logo;

	const fly = async () => {
		await Promise.race([logo.decode(), new Promise((done) => setTimeout(done, 500))]);
		await new Promise(requestAnimationFrame);
		// The gap is 90 × 78 in a logo 989 wide. It has to end up larger than the window.
		const unit = box.offsetWidth / 989;
		const size = 1.15 * Math.max(screen.offsetWidth / (90 * unit), screen.offsetHeight / (78 * unit));
		// Looks steady only if each step multiplies the size, so the steps are calculated.
		const steps = Array.from({ length: 41 }, (_, i) => {
			const t = i / 40;
			const centred = 1 - (1 - t) ** 2;
			// The gap is slightly away from the center of the logo.
			return `translate(${0.25 * centred}%, ${-1.8 * centred}%) scale(${size ** (t ** 1.8)})`;
		});
		box.querySelector('.plug')!.animate({ opacity: [1, 0] }, { duration: 120, fill: 'forwards' });
		// The letters are black: if they filled the window, it would look like a dark flash.
		box.animate({ opacity: [1, 1, 0, 0], offset: [0, 0.5, 0.8, 1] }, { duration: 550, fill: 'forwards' });
		await box.animate({ transform: steps }, { duration: 550, fill: 'forwards' }).finished;
	};
	fly()
		.catch(() => {})
		.then(() => root.classList.remove('intro'));
}
