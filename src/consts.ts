export const SITE_TITLE = 'Emilio Barragán';
export const SITE_HANDLE = 'emibarrod';
export const SITE_DESCRIPTION =
	'Personal website of Emilio Barragán — writing about tech, data, and whatever else catches my interest, plus TIL notes and projects.';
export const AUTHOR_NAME = 'Emilio Barragán Rodríguez';
export const AUTHOR_ROLE = 'Data Engineer';

export const SOCIAL_LINKS = [
	{
		name: 'GitHub',
		href: 'https://github.com/emibarrod',
		handle: '@emibarrod',
	},
	{
		name: 'LinkedIn',
		href: 'https://www.linkedin.com/in/emibarrod/',
		handle: 'in/emibarrod',
	},
	{
		name: 'X',
		href: 'https://x.com/emibarrod',
		handle: '@emibarrod',
	},
] as const;

export const NAV_LINKS = [
	{ label: 'Blog', href: '/blog' },
	{ label: 'TIL', href: '/til' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'CV', href: '/cv' },
] as const;
