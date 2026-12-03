export const name = 'Shaked Wertheimer';

/** Each part's own page, and its place on the home page (where the top bar leads on a computer). */
export const menu = [
	{ label: 'Work', href: '/work/', section: 'work' },
	{ label: 'SHAKS', href: '/shaks/', section: 'shaks' },
	{ label: 'AI Playground', href: '/playground/', section: 'playground' },
	{ label: 'About', href: '/about/', section: 'about' },
	{ label: 'Let’s talk', href: '/lets-talk/', section: 'lets-talk' },
];

// Already typed in the chat when WhatsApp opens, on a phone or a computer.
const whatsappMessage = "Hi, let's make something ridiculously good together!";

export const contact = [
	{ label: 'WhatsApp', href: `https://wa.me/972527495423?text=${encodeURIComponent(whatsappMessage).replace(/'/g, '%27')}` },
	{ label: 'Instagram', href: 'https://www.instagram.com/shakked_wertheimer' },
	{ label: 'Email', href: 'mailto:shakedwert@gmail.com' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/shaked-wertheimer-182212241/' },
];
