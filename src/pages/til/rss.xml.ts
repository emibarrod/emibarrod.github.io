import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_TITLE } from '../../consts';
import { getPublishedTils } from '../../utils/content';

export async function GET(context: APIContext) {
	const tils = await getPublishedTils();
	return rss({
		title: `${SITE_TITLE} — TIL`,
		description: 'Today I Learned notes on data engineering, SQL, dbt, Airflow, and Python.',
		site: context.site!,
		items: tils.map((til) => ({
			title: `TIL: ${til.data.title}`,
			pubDate: til.data.pubDate,
			description: til.data.description ?? til.data.title,
			categories: til.data.tags,
			link: `/til/${til.id}/`,
		})),
	});
}
