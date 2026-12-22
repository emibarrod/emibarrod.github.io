export const SITE_TITLE = 'Emilio Barragán';
export const SITE_HANDLE = 'emibarrod';
export const SITE_DESCRIPTION =
	'Data Engineer building scalable analytics pipelines, dbt models, and AI-assisted data workflows. Articles, TIL notes, and projects.';
export const AUTHOR_NAME = 'Emilio Barragán Rodríguez';
export const AUTHOR_ROLE = 'Data Engineer';
export const AUTHOR_LOCATION = 'Seville, Spain · Remote';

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
	{ label: 'About', href: '/about' },
] as const;
