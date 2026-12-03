// Not on any page for now (the Work page uses projects.ts): the three works and their traced star shapes, kept for later.
import lighter from '../assets/work/lighter-extended.webp';
import remember from '../assets/work/we-remember-differently.webp';
import microphone from '../assets/work/microphone-extended.webp';

// The "-extended" images continue their own background, so they can sit small in a star.
export const works = [
	{
		points: [
			[287.2, 518], [303.8, 630.8], [403.3, 622.9], [320, 693.8], [358.4, 794.8],
			[262, 734.6], [165.8, 788.2], [209.3, 696.4], [143.3, 653.3], [235.4, 632.4],
		] as [number, number][],
		image: {
			src: lighter,
			alt: 'Photo of an open metal lighter with a hand-drawn yellow flame lighting a drawn cigarette',
			width: 100, left: 0, top: -2.2, background: '#fcfdfc',
		},
	},
	{
		points: [
			[647.7, 714], [678.8, 834], [774.3, 839], [702.8, 902], [753.8, 1013],
			[651.4, 936.6], [565.6, 980.4], [595.4, 890.4], [525.4, 836], [612.8, 826.6],
		] as [number, number][],
		image: {
			src: remember,
			alt: 'Pixelated magenta shape behind overlapping, colour-shifted text reading “We remember differently”',
			width: 73.9, left: 14.7, top: 32.3, background: '#f8f6ff',
		},
	},
	{
		// The mockup crops this one; its two lower tips continue the visible edges.
		points: [
			[293.2, 911], [300, 1019.2], [402.3, 1002.8], [311.6, 1078], [341.2, 1173.3],
			[247.6, 1123.5], [145, 1184.1], [198, 1092], [135, 1055], [231.8, 1026.6],
		] as [number, number][],
		image: {
			src: microphone,
			alt: 'Film title frame with a microphone lying on stained paper',
			width: 104.7, left: -6.4, top: -1.3, background: '#a49c8f',
		},
	},
];
