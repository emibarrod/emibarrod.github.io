import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getPublishedBlogPosts } from '../utils/content';

export async function GET(context: APIContext) {
	const posts = await getPublishedBlogPosts();
	return rss({
		title: `${SITE_TITLE} — Blog`,
		description: SITE_DESCRIPTION,
		site: context.site!,
		items: posts.map((post) => ({
			title: post.data.title,
			pubDate: post.data.pubDate,
			description: post.data.description,
			categories: post.data.tags,
			link: `/blog/${post.id}/`,
		})),
	});
}
