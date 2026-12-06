import type { ImageMetadata } from 'astro';
import codoFactory from '../assets/work/codo/ai-factory.webp';
import codoConstraint from '../assets/work/codo/constraint.webp';
import codoDelivery from '../assets/work/codo/delivery.webp';
import codoHome from '../assets/work/codo/home.webp';
import codoMobileConstraint from '../assets/work/codo/mobile-constraint.webp';
import codoMobileDelivery from '../assets/work/codo/mobile-delivery.webp';
import codoMobileHome from '../assets/work/codo/mobile-home.webp';
import codoMobileServices from '../assets/work/codo/mobile-services.webp';
import codoServices from '../assets/work/codo/services.webp';
import reindeer from '../assets/work/baby-reindeer/title-sequence.webp';
import maze from '../assets/work/maze-9/commercial.webp';
import dontWorry from '../assets/work/dont-worry/dont-worry.webp';
import quit1 from '../assets/work/i-quit/part-1.webp';
import quit2 from '../assets/work/i-quit/part-2.webp';
import quit3 from '../assets/work/i-quit/part-3.webp';
import suitesCover from '../assets/work/suites/cover-logo.webp';
import suites1 from '../assets/work/suites/page-1.webp';
import suites2 from '../assets/work/suites/page-2.webp';
import suites3 from '../assets/work/suites/page-3.webp';
import suites4 from '../assets/work/suites/page-4.webp';
import suites5 from '../assets/work/suites/page-5.webp';
import suites6 from '../assets/work/suites/page-6.webp';
import suites7 from '../assets/work/suites/page-7.webp';
import suites8 from '../assets/work/suites/page-8.webp';
import suites9 from '../assets/work/suites/page-9.webp';
import suites10 from '../assets/work/suites/page-10.webp';
import managerCover from '../assets/work/manager-dev/cover.webp';
import weRemember from '../assets/work/we-remember-differently/hearts.webp';

interface Screenshot {
	src: ImageMetadata;
	alt: string;
}

export interface Site {
	/** The live site. Opens from the cover and from the "Visit website" button. */
	url: string;
	cover: Screenshot;
	desktop: Screenshot[];
	mobile: Screenshot[];
}

/** The filters above the gallery. Each project is in one; “All Work” shows every one. */
export const filters = [
	{ id: 'all', label: 'All Work' },
	{ id: 'motion-animation', label: 'Motion & Animation' },
	{ id: 'branding', label: 'Branding' },
	{ id: 'digital-design', label: 'Digital Design' },
] as const;

export type Filter = Exclude<(typeof filters)[number]['id'], 'all'>;

export interface Project {
	/** The project page's address: /work/<slug>/. */
	slug: string;
	title: string;
	/** A short definition shown under the title, such as “Website Design”. */
	subtitle?: string;
	/** The one filter that shows this project. */
	category: Filter;
	/** The gallery card's picture. */
	thumbnail: ImageMetadata;
	/** A muted loop played on the gallery card on hover (not on touch screens). `start` is in seconds. */
	preview?: { src: string; start?: number };
	/** Shown beside the subtitle. Leave out to use the “Year” fact. */
	year?: string;
	/** Leave a blank line between paragraphs. While empty, its place shows only in local preview. */
	text: string;
	/** Project facts shown beside the description, in this order. Leave out to show none. */
	info?: { label: string; value: string }[];
	/** Videos in a series are all shown at the same size, and each needs a label. */
	videos?: { label?: string; src: string; poster: ImageMetadata }[];
	/** For website projects, in place of videos. */
	site?: Site;
	/**
	 * Pages of a document, such as a brand book, three in a row. The first `lead` pages
	 * (3 unless set) show right under the title; the rest after the description.
	 */
	pages?: { src: ImageMetadata; alt: string }[];
	lead?: number;
}

export const projects: Project[] = [
	{
		slug: 'we-remember-differently',
		title: 'We Remember Differently',
		subtitle: 'Experimental Short Film',
		category: 'motion-animation',
		thumbnail: weRemember,
		preview: { src: '/videos/we-remember-differently/we-remember-differently.mp4' },
		text: `An 18-second mixed-media motion piece exploring the selective and subjective nature of human memory, created as part of my Visual Communication studies at Shenkar.

The concept is based on the idea that memory is not an accurate recording of reality, but a personal interpretation shaped by emotions, experiences, and time. Two people can experience the exact same moment and remember it completely differently.

The creative process combines analog and digital techniques. I printed photographs, drew directly onto them, scanned the altered images, and brought them into After Effects for animation and editing.

The physical manipulation of the images serves as a visual metaphor for the way we continuously alter and reconstruct our memories.`,
		info: [
			{ label: 'Discipline', value: 'Motion Design, Mixed Media' },
			{ label: 'Format', value: 'Experimental Short Film' },
			{ label: 'Context', value: 'Academic Project — Shenkar' },
			{ label: 'Year', value: '2026' },
			{ label: 'Duration', value: '18 seconds' },
			{ label: 'Role', value: 'Concept Development, Art Direction, Image-Making, Animation, Editing & Sound Design' },
			{ label: 'Technique', value: 'Hand-Drawn Illustration, Print, Scan & Digital Animation' },
			{ label: 'Tools', value: 'Adobe After Effects' },
		],
		videos: [{ src: '/videos/we-remember-differently/we-remember-differently.mp4', poster: weRemember }],
	},
	{
		slug: 'i-quit',
		title: 'I Quit',
		subtitle: 'Mixed Media Animation',
		category: 'motion-animation',
		thumbnail: quit3,
		preview: { src: '/videos/i-quit/part-3.mp4' },
		text: `A three-part animated series created as part of my Visual Communication studies at Shenkar, inspired by a personal attempt to quit smoking.

The project explores the absurdity of quitting: from the initial decision to stop, through the stage where everything starts looking like a cigarette, to finding yourself back at day one.

The story is told without dialogue, using visual humor, exaggeration, sound design, and the personification of a cigarette as a character.

The creative process involved concept development, storyboarding, photography, hand-drawn illustrations, stop-motion animation, editing, and sound design.`,
		info: [
			{ label: 'Discipline', value: 'Motion Design, Mixed Media Animation' },
			{ label: 'Format', value: 'Three-Part Animated Series' },
			{ label: 'Context', value: 'Academic Project — Shenkar' },
			{ label: 'Year', value: '2026' },
			{ label: 'Role', value: 'Concept, Art Direction, Photography, Illustration, Animation & Sound Design' },
			{ label: 'Technique', value: 'Mixed Media Stop Motion' },
		],
		videos: [
			{ label: 'P.1', src: '/videos/i-quit/part-1.mp4', poster: quit1 },
			{ label: 'P.2', src: '/videos/i-quit/part-2.mp4', poster: quit2 },
			{ label: 'P.3', src: '/videos/i-quit/part-3.mp4', poster: quit3 },
		],
	},
	{
		slug: 'baby-reindeer',
		title: 'Baby Reindeer',
		subtitle: 'Title Sequence',
		category: 'motion-animation',
		thumbnail: reindeer,
		preview: { src: '/videos/baby-reindeer/title-sequence.mp4' },
		text: `A 40-second title sequence for the television series Baby Reindeer, created as part of my Visual Communication studies at Shenkar.

The sequence translates the show's themes of obsession, discomfort, and psychological tension into a visual language without revealing the plot.

All imagery was created exclusively using AI tools. The creative process involved concept development, art direction, AI image-making, and building a cohesive visual world, followed by animation, compositing, and editing in After Effects.`,
		info: [
			{ label: 'Discipline', value: 'Motion Design, AI Image-Making, Sound Design' },
			{ label: 'Format', value: 'TV Title Sequence' },
			{ label: 'Context', value: 'Academic Project — Shenkar' },
			{ label: 'Year', value: '2026' },
			{ label: 'Duration', value: '40 seconds' },
			{ label: 'Role', value: 'Concept, Art Direction, Image-Making, Motion & Sound Design' },
			{ label: 'Tools', value: 'Generative AI, Adobe After Effects' },
		],
		videos: [{ src: '/videos/baby-reindeer/title-sequence.mp4', poster: reindeer }],
	},
	{
		slug: 'dont-worry',
		title: 'Don’t Worry',
		subtitle: 'Motion Graphics',
		category: 'motion-animation',
		thumbnail: dontWorry,
		preview: { src: '/videos/dont-worry/dont-worry.mp4' },
		text: `A motion graphics project created as part of my Visual Communication studies at Shenkar.

The brief was to select an artist, song, or existing artwork and develop a visual language that reflects its content and character.

I chose Everybody’s Free (To Wear Sunscreen) by Baz Luhrmann, a song that explores growing up, worrying, and gaining perspective on life.

I created a personal interpretation of the song by combining childhood archival footage, typography, animation, and analog aesthetics. The use of personal and nostalgic materials creates a connection between the lyrics and my own experience of growing up.`,
		info: [
			{ label: 'Discipline', value: 'Motion Design' },
			{ label: 'Format', value: 'Motion Graphics Film' },
			{ label: 'Context', value: 'Academic Project — Shenkar' },
			{ label: 'Year', value: '2025' },
			{ label: 'Duration', value: '36 seconds' },
			{ label: 'Role', value: 'Concept Development, Art Direction, Motion Design & Video Editing' },
			{ label: 'Technique', value: 'Archival Footage, Typography & Animation' },
		],
		videos: [{ src: '/videos/dont-worry/dont-worry.mp4', poster: dontWorry }],
	},
	{
		slug: 'maze-9',
		title: 'Maze 9',
		subtitle: 'Commercial',
		category: 'motion-animation',
		thumbnail: maze,
		preview: { src: '/videos/maze-9/commercial.mp4' },
		text: `A live-action commercial for the Tel Aviv municipality's public study spaces at Maze 9, created as part of my Visual Communication studies at Shenkar.

The original brief was to explore the concept of a chase or a war. I chose to interpret it through a humorous, everyday situation: the battle over a power outlet in a coffee shop.

This familiar and slightly absurd situation became the basis for a commercial that presents public study spaces as a solution, turning a minor everyday conflict into a dramatic event through humor and visual storytelling.

The creative process involved concept development, creative direction, production, and video editing.`,
		info: [
			{ label: 'Discipline', value: 'Advertising, Filmmaking' },
			{ label: 'Format', value: 'Live-Action Commercial' },
			{ label: 'Context', value: 'Academic Project — Shenkar' },
			{ label: 'Year', value: '2025' },
			{ label: 'Duration', value: '1:35' },
			{ label: 'Role', value: 'Concept Development, Creative Direction, Production & Video Editing' },
			{ label: 'Technique', value: 'Live-Action Video' },
		],
		videos: [{ src: '/videos/maze-9/commercial.mp4', poster: maze }],
	},
	{
		slug: 'codo',
		title: 'Codo',
		subtitle: 'Website Design',
		category: 'digital-design',
		thumbnail: codoHome,
		text: `Website design for Codo, developed as a commercial client project.

The challenge was to create a digital identity for a technology company that communicates professionalism and innovation without looking like another generic AI website.

The visual language combines bold typography, a structured grid, a green color palette with subtle purple accents, black-and-white photography, and interactive elements.

The process involved designing the homepage and developing a consistent visual language across the rest of the website, working directly with the client. Beyond design, I worked with Claude Code and GitHub, allowing me to be involved in the implementation process as well.`,
		info: [
			{ label: 'Discipline', value: 'Web Design, UI/UX' },
			{ label: 'Context', value: 'Commercial Project' },
			{ label: 'Year', value: '2026' },
			{ label: 'Role', value: 'Website Design & Digital Visual Language' },
			{ label: 'Tools', value: 'Claude Code, GitHub' },
		],
		site: {
			url: 'https://codo.tech/',
			cover: { src: codoHome, alt: 'Codo home page: “Ship what matters. Build what lasts.” beside a green 3D logo' },
			desktop: [
				{ src: codoServices, alt: 'Services section with three cards for engineering delivery' },
				{ src: codoDelivery, alt: 'Diagram from ticket to production, above a delivery chart' },
				{ src: codoFactory, alt: 'AI Software Factory page with an illustration of three linked cubes' },
				{ src: codoConstraint, alt: '“Velocity dies the same way everywhere” section, with a red accent' },
			],
			mobile: [
				{ src: codoMobileHome, alt: 'Home page on mobile' },
				{ src: codoMobileServices, alt: 'Services section on mobile' },
				{ src: codoMobileDelivery, alt: 'Ticket to production diagram on mobile' },
				{ src: codoMobileConstraint, alt: '“Velocity dies the same way everywhere” section on mobile' },
			],
		},
	},
	{
		slug: 'suites',
		title: 'Suites',
		subtitle: 'Brand Identity',
		category: 'branding',
		thumbnail: suitesCover,
		text: `A brand identity project for Suites, a technology company developing open-source tools for developers.

The challenge was to build a master brand that brings a growing family of products together under one visual identity, without looking like another generic tech brand.

The visual concept was inspired by children's wooden construction toys — simple, individual pieces that can be assembled in different ways to create something bigger. This idea of modularity became the foundation of the brand identity, reflecting the flexibility and interconnected nature of the company's products.

The concept is expressed through the modular logo, graphic elements, typography, and the use of pink as the brand's signature color. The visual system balances the playful nature of the original inspiration with the precision of a technology brand.

The creative process involved research, concept development, logo design, building a color and typography system, developing graphic assets, and creating a comprehensive brand book.

The website is currently under development, so this case study focuses exclusively on the brand identity and its visual system.`,
		info: [
			{ label: 'Discipline', value: 'Branding, Visual Identity' },
			{ label: 'Format', value: 'Brand Identity & Brand Guidelines' },
			{ label: 'Context', value: 'Commercial Project' },
			{ label: 'Year', value: '2026' },
			{ label: 'Role', value: 'Concept Development, Art Direction, Branding & Graphic Design' },
			{ label: 'Deliverables', value: 'Logo, Color System, Typography, Graphic Elements & Brand Book' },
		],
		pages: [
			{ src: suites1, alt: 'Brand book cover: the Suites logo in pink on a dark background' },
			{ src: suites3, alt: 'The mark: the primary lockup, the symbol, and the logo on light, pink and dark backgrounds' },
			{ src: suites5, alt: 'Brand palette: dark, mid and soft pink, with the dark and light mode colors' },
			{ src: suites2, alt: 'The brand: what Suites is, and four brand principles' },
			{ src: suites4, alt: 'Logo misuse: what not to do with the mark' },
			{ src: suites6, alt: 'Contrast pairs that meet WCAG AA in dark and light mode' },
			{ src: suites7, alt: 'Type system: Onest, Hanken Grotesk and JetBrains Mono' },
			{ src: suites8, alt: 'Core interface elements: buttons, panels and the signature grid background' },
			{ src: suites9, alt: 'Movement rules: the intro, the headline, grid sparkles and micro-interactions' },
			{ src: suites10, alt: 'Tokens quick reference, ending with the Suites logo' },
		],
	},
	{
		slug: 'manager-dev',
		title: 'Manager.dev',
		subtitle: 'Brand Identity',
		category: 'branding',
		thumbnail: managerCover,
		text: `A brand identity project for Manager.dev, a professional newsletter for engineering managers in the tech industry.

The challenge was to create a visual identity that bridges the worlds of technology and editorial content, balancing professionalism with an approachable and contemporary aesthetic.

The visual language combines contrasting typographic weights, a muted blue color palette, and a marker-inspired graphic element that references the act of reading, highlighting, and identifying important information.

The creative process involved logo design, the development of a standalone brand mark, a color and typography system, and the creation of brand guidelines.`,
		info: [
			{ label: 'Discipline', value: 'Branding, Visual Identity' },
			{ label: 'Context', value: 'Commercial Project' },
			{ label: 'Year', value: '2026' },
			{ label: 'Role', value: 'Concept Development, Art Direction & Brand Design' },
			{ label: 'Deliverables', value: 'Logo, Brand Mark, Color Palette, Typography & Brand Book' },
		],
	},
];

/**
 * The gallery, in order. Each card's width on a 12-column grid: full (all 12, a featured
 * project), large (7), half (6) or small (5). All are half for now, so every card is the
 * same size, two in a row. On a tablet everything but full is half; on a phone, full.
 * The same order sets “Previous” and “Next” on the project pages.
 */
export const gallery: { slug: string; size: CardSize }[] = [
	{ slug: 'we-remember-differently', size: 'half' },
	{ slug: 'baby-reindeer', size: 'half' },
	{ slug: 'i-quit', size: 'half' },
	{ slug: 'maze-9', size: 'half' },
	{ slug: 'dont-worry', size: 'half' },
	{ slug: 'codo', size: 'half' },
	{ slug: 'suites', size: 'half' },
	{ slug: 'manager-dev', size: 'half' },
];

export type CardSize = 'full' | 'large' | 'half' | 'small';

export const columnsFor: Record<CardSize, number> = { full: 12, large: 7, half: 6, small: 5 };

/** Projects in gallery order. */
export const ordered: Project[] = gallery.map(({ slug }) => {
	const project = projects.find((p) => p.slug === slug);
	if (!project) throw new Error(`No project “${slug}” for the gallery`);
	return project;
});

export const yearOf = (project: Project) =>
	project.year ?? project.info?.find(({ label }) => label.toLowerCase() === 'year')?.value;
