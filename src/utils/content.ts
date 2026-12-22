import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;
export type TilEntry = CollectionEntry<'til'>;
export type ProjectEntry = CollectionEntry<'projects'>;

export function isPublished(draft?: boolean): boolean {
	return import.meta.env.PROD ? !draft : true;
}

export function slugifyTag(tag: string): string {
	return tag
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export async function getPublishedBlogPosts(): Promise<BlogEntry[]> {
	const posts = await getCollection('blog', ({ data }) => isPublished(data.draft));
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPublishedTils(): Promise<TilEntry[]> {
	const tils = await getCollection('til', ({ data }) => isPublished(data.draft));
	return tils.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getAllProjects(): Promise<ProjectEntry[]> {
	const projects = await getCollection('projects');
	return projects.sort((a, b) => a.data.order - b.data.order || b.data.year.localeCompare(a.data.year));
}

export interface TagSummary {
	name: string;
	slug: string;
	count: number;
	blogCount: number;
	tilCount: number;
}

export async function getAllTags(): Promise<TagSummary[]> {
	const [posts, tils] = await Promise.all([getPublishedBlogPosts(), getPublishedTils()]);
	const map = new Map<string, TagSummary>();

	for (const post of posts) {
		for (const rawTag of post.data.tags) {
			const slug = slugifyTag(rawTag);
			const existing = map.get(slug);
			if (existing) {
				existing.count += 1;
				existing.blogCount += 1;
			} else {
				map.set(slug, { name: rawTag, slug, count: 1, blogCount: 1, tilCount: 0 });
			}
		}
	}

	for (const til of tils) {
		for (const rawTag of til.data.tags) {
			const slug = slugifyTag(rawTag);
			const existing = map.get(slug);
			if (existing) {
				existing.count += 1;
				existing.tilCount += 1;
			} else {
				map.set(slug, { name: rawTag, slug, count: 1, blogCount: 0, tilCount: 1 });
			}
		}
	}

	return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function formatShortDate(date: Date): string {
	return date.toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
	});
}

export function formatIsoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}
