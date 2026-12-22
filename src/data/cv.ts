export interface ExperienceItem {
	role: string;
	company: string;
	employmentType: string;
	period: string;
	location: string;
	summary?: string;
	highlights: string[];
}

export interface SkillGroup {
	category: string;
	items: string[];
}

export interface LanguageItem {
	language: string;
	level: string;
}

export interface CVData {
	name: string;
	headline: string;
	location: string;
	summary: string;
	links: { label: string; href: string; display: string }[];
	experience: ExperienceItem[];
	skills: SkillGroup[];
	languages: LanguageItem[];
}

export const cvData: CVData = {
	name: 'Emilio Barragán Rodríguez',
	headline: 'Data Engineer',
	location: 'Seville, Spain · Remote',
	summary:
		'Data Engineer with 5+ years of experience across data engineering, analytics, and applied machine learning. Focused on building reliable, terabyte-scale pipelines with Airflow, dbt, BigQuery, and Python, improving developer experience, and designing AI-assisted engineering workflows.',
	links: [
		{ label: 'Website', href: 'https://emibarrod.com', display: 'emibarrod.com' },
		{ label: 'GitHub', href: 'https://github.com/emibarrod', display: 'github.com/emibarrod' },
		{
			label: 'LinkedIn',
			href: 'https://www.linkedin.com/in/emibarrod/',
			display: 'linkedin.com/in/emibarrod',
		},
		{ label: 'X', href: 'https://x.com/emibarrod', display: 'x.com/emibarrod' },
	],
	experience: [
		{
			role: 'Mid Data Engineer',
			company: 'Adsmurai',
			employmentType: 'Full-time',
			period: 'Dec 2025 – Present',
			location: 'Remote',
			summary:
				'Data engineer on the Adsmurai Marketing Platform, a SaaS that brands and agencies use to manage and measure their marketing performance. Building the pipelines behind its client-facing analytics.',
			highlights: [
				'Built a Google Keywords pipeline (Airflow, dbt, BigQuery) processing terabytes of search data, powering the product feature clients use to find their best-performing keywords.',
				'Built a Mailchimp API ingestion pipeline bringing email campaign performance into the platform alongside paid media data.',
				'Built a social listening data pipeline in dbt feeding brand-monitoring insights into the product.',
				'Integrated HubSpot CRM data and matched campaign data with ad spend, letting clients connect marketing investment to CRM outcomes.',
				"Led the team's AI initiative: designed the Claude-based engineering setup (agents, skills, hooks, shared context) that automates recurring data engineering work.",
			],
		},
		{
			role: 'Mid Data Engineer',
			company: 'Clarity AI',
			employmentType: 'Full-time',
			period: 'Mar 2024 – May 2025',
			location: 'Remote',
			highlights: [
				'Designed 5+ Airflow-orchestrated pipelines ingesting sustainability data from financial data providers, supporting ESG reporting for institutional investors.',
				'Owned 10+ production pipelines end to end, serving business-critical reporting.',
				'Built and refactored the dbt models behind core sustainability metrics, cutting run times and raising test coverage.',
				'Cut local dev environment setup from 15+ minutes to under 2 (~90%) through automated tooling, used by 45+ engineers and analysts.',
			],
		},
		{
			role: 'Junior Data Engineer',
			company: 'Smartup Agencia Growth',
			employmentType: 'Full-time',
			period: 'May 2023 – Mar 2024',
			location: 'Seville, Spain · Remote',
			summary:
				'Data engineering consultancy for clients across multiple industries, building Python ETLs on AWS (Lambda, EC2).',
			highlights: [
				'Built ETL pipelines feeding the executive dashboards of a company with €200M+ annual revenue.',
				'Extracted and processed thousands of pharmacy documents, APIs, and databases into structured, analysis-ready data.',
				"Developed the ETLs behind an Andalusian city council's tourism dashboards.",
				'Cleaned and analysed years of operational data for a leading Spanish coffee company to help optimize its brewing process.',
				'Built pipelines collecting job-market data from LinkedIn and Indeed.',
			],
		},
		{
			role: 'Junior Data Scientist',
			company: 'Possible Incorporated S.L.',
			employmentType: 'Full-time',
			period: 'Jun 2022 – Feb 2023',
			location: 'Seville, Spain · Remote',
			highlights: [
				'Built TensorFlow computer-vision models that detect colour codes on mining rock samples and translate them into their meaning.',
				'Dockerized ML and image-processing applications for deployment.',
				'Built API-based data pipelines.',
				'Supervised and mentored two data interns throughout their internships.',
			],
		},
		{
			role: 'Data & Analytics Specialist',
			company: 'BABEL',
			employmentType: 'Apprenticeship',
			period: 'Nov 2021 – Jun 2022',
			location: 'Seville, Spain',
			highlights: [
				'Designed data models for internal Power BI dashboards.',
				'Built ETL pipelines in Azure Data Factory.',
			],
		},
		{
			role: 'Junior Data Scientist',
			company: 'PwC España',
			employmentType: 'Internship',
			period: 'Jul 2021 – Sep 2021',
			location: 'Andalusia, Spain',
			highlights: ['Developed an image-matching ML system using computer vision.'],
		},
		{
			role: 'Intern Data Scientist',
			company: 'Athento: Smart Document Management',
			employmentType: 'Internship',
			period: 'Aug 2020 – Jan 2021',
			location: 'Spain',
			highlights: [
				'Implemented data science features in a Django-based document management platform.',
				'Analysed document data to support those features.',
			],
		},
	],
	skills: [
		{
			category: 'Data Engineering & Warehousing',
			items: ['Apache Airflow', 'dbt', 'Google BigQuery', 'SQL', 'Data Modeling', 'ETL / ELT'],
		},
		{
			category: 'Languages & Backend',
			items: ['Python', 'REST APIs', 'Django'],
		},
		{
			category: 'Cloud & Dev Tooling',
			items: ['AWS (Lambda, EC2)', 'Azure Data Factory', 'Docker', 'Developer Experience Tooling'],
		},
		{
			category: 'AI, ML & Analytics',
			items: ['AI Engineering Workflows (Claude agents, skills, hooks)', 'TensorFlow', 'Computer Vision', 'Power BI'],
		},
	],
	languages: [
		{ language: 'Spanish', level: 'Native' },
		{ language: 'English', level: 'Professional working proficiency' },
	],
};
