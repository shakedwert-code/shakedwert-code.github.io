import type { ImageMetadata } from 'astro';
import dreamerCover from '../assets/playground/im-a-dreamer/cover.webp';
import hated1 from '../assets/playground/i-hated-ai/slide-1.webp';
import hated2 from '../assets/playground/i-hated-ai/slide-2.webp';
import hated3 from '../assets/playground/i-hated-ai/slide-3.webp';
import hated4 from '../assets/playground/i-hated-ai/slide-4.webp';
import hated5 from '../assets/playground/i-hated-ai/slide-5.webp';
import hated6 from '../assets/playground/i-hated-ai/slide-6.webp';
import thing1 from '../assets/playground/one-thing/slide-1.webp';
import thing2 from '../assets/playground/one-thing/slide-2.webp';
import thing3 from '../assets/playground/one-thing/slide-3.webp';
import thing4 from '../assets/playground/one-thing/slide-4.webp';
import thing5 from '../assets/playground/one-thing/slide-5.webp';
import thing6 from '../assets/playground/one-thing/slide-6.webp';

export interface PlaygroundProject {
	title: string;
	/** Slides are shown at 4:5, one at a time. The alt text includes the words on the slide. */
	slides?: { src: ImageMetadata; alt: string }[];
	/** In place of slides. The cover is 4:5, and the video plays whole inside the same frame. */
	video?: { src: string; poster: ImageMetadata };
}

/** Three cards fit in a row. Until there are this many, empty places show in local preview. */
export const places = 3;

export const playground: PlaygroundProject[] = [
	{
		title: 'I Hated AI',
		slides: [
			{ src: hated1, alt: '“I hated AI”, over a woman lying on a red floor among a laptop, a camera and coffee' },
			{ src: hated2, alt: '“It felt like cheating. Too fast. Too easy. Too empty.”, over a portrait with giant collaged eyes on green' },
			{ src: hated3, alt: '“Then I realized: the tool was never the interesting part.”, over a giant woman leaning on washing machines in a street' },
			{ src: hated4, alt: '“AI didn’t make me more creative. It made me more fearless with creativity.”, over a giant woman bending towards a tiny one' },
			{ src: hated5, alt: '“Anyone can generate an image. But the real skill is knowing what to ask for, what to keep, what to kill.”, over a portrait split by mirror shards' },
			{ src: hated6, alt: '“And here’s the best part: I got really good at it.”, over a woman holding a balloon of her own face on pink' },
		],
	},
	{
		title: 'One Thing',
		slides: [
			{ src: thing1, alt: '“I’m bad at choosing one thing.”, beside torn photos of two eyes and lips held by red tape' },
			{ src: thing2, alt: '“I used to hate that about myself.”, under a woman covering her eyes with a book of eyes' },
			{ src: thing3, alt: '“I always felt like talented people had one thing. And me? I was always pulled in too many directions.”, over a portrait cut into strips that look different ways' },
			{ src: thing4, alt: '“For a long time, I thought it meant I wasn’t focused enough.”, on paper with two torn holes showing eyes' },
			{ src: thing5, alt: '“Then AI made me see it differently. The thing I hated about myself started feeling useful. I found a way to use all those different skills together.”, beside an eye made of paper strips' },
			{ src: thing6, alt: '“Maybe I was never supposed to pick one thing. Maybe being versatile was that one thing.”, among torn portraits with different expressions' },
		],
	},
	{
		title: 'I’m a Dreamer',
		video: { src: '/videos/im-a-dreamer/im-a-dreamer.mp4', poster: dreamerCover },
	},
];
