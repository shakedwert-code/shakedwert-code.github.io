export type Point = [number, number];

// The big star's corner points, traced from the 842-wide mockup, clockwise from the top tip.
export const heroStar: Point[] = [
	[619.1, 76], [659.8, 222.7], [774.3, 232.2], [691.3, 305.4], [755.4, 441.5],
	[630.6, 346.6], [529.7, 396.6], [562.3, 288.5], [477.2, 221], [580.8, 211.8],
];

/** A star's box, and its outline with every corner replaced by an arc, relative to that box. */
export function roundedStar(points: Point[], radius: number) {
	const xs = points.map(([px]) => px);
	const ys = points.map(([, py]) => py);
	const x = Math.min(...xs);
	const y = Math.min(...ys);
	const w = Math.max(...xs) - x;
	const h = Math.max(...ys) - y;

	const n = points.length;
	const commands = points.map(([px, py], i) => {
		const [ax, ay] = points[(i + n - 1) % n];
		const [bx, by] = points[(i + 1) % n];
		const la = Math.hypot(ax - px, ay - py);
		const lb = Math.hypot(bx - px, by - py);
		const [ux, uy] = [(ax - px) / la, (ay - py) / la];
		const [vx, vy] = [(bx - px) / lb, (by - py) / lb];
		const half = Math.acos(ux * vx + uy * vy) / 2;
		const cut = Math.min(radius / Math.tan(half), la * 0.4, lb * 0.4);
		const r = cut * Math.tan(half);
		const sweep = ux * vy - uy * vx < 0 ? 1 : 0;
		const at = (dx: number, dy: number) =>
			`${(px - x + dx * cut).toFixed(2)} ${(py - y + dy * cut).toFixed(2)}`;
		return `${i ? 'L' : 'M'}${at(ux, uy)}A${r.toFixed(2)} ${r.toFixed(2)} 0 0 ${sweep} ${at(vx, vy)}`;
	});

	return { x, y, w, h, path: `${commands.join('')}Z` };
}
