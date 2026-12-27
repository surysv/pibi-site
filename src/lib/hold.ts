/**
 * Keeps a clicked row under the mouse while another one above it closes.
 * Stops as soon as the visitor scrolls. The list needs `overflow-anchor: none`.
 */
export function hold(row: HTMLElement) {
	const top = row.getBoundingClientRect().top;
	const end = performance.now() + 700;
	let taken = false;
	const release = () => (taken = true);
	addEventListener('wheel', release, { once: true, passive: true });
	addEventListener('touchmove', release, { once: true, passive: true });
	(function step() {
		if (taken || performance.now() > end || !row.isConnected) {
			removeEventListener('wheel', release);
			removeEventListener('touchmove', release);
			return;
		}
		scrollBy({ top: row.getBoundingClientRect().top - top, behavior: 'instant' });
		requestAnimationFrame(step);
	})();
}
