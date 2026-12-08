import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';
import { getAllBlogs } from '@/lib/content/getAllBlogs';
import { getAllNotes } from '@/lib/content/getAllNotes';
import { getAllProjects } from '@/lib/content/getAllProjects';

export const dynamic = 'force-static';

function safeDate(value: string | undefined, fallback: string): string {
	if (!value) return fallback;
	const d = new Date(value);
	return isNaN(d.getTime()) ? fallback : d.toISOString();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const blogs = await getAllBlogs();
	const notes = await getAllNotes();
	const { projects } = await getAllProjects();

	const now = new Date().toISOString();

	// Static pages
	const staticPages: MetadataRoute.Sitemap = [
		{ url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
		{ url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
		{ url: `${SITE_URL}/projects`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${SITE_URL}/notes`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${SITE_URL}/engineering`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${SITE_URL}/engineering/frontend-architecture`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${SITE_URL}/zen`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${SITE_URL}/tao`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${SITE_URL}/mcp`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${SITE_URL}/mcp/deep-dive`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
		{ url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
		{ url: `${SITE_URL}/now`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
		{ url: `${SITE_URL}/social`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
		{ url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
		// Blog tag pages
		{ url: `${SITE_URL}/blog/tag/web-performance`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
		{ url: `${SITE_URL}/blog/tag/frontend-architecture`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
		{ url: `${SITE_URL}/blog/tag/engineering-principles`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
		{ url: `${SITE_URL}/blog/tag/fintech`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
		// Zen principle pages
		{ url: `${SITE_URL}/zen/calm-software-builds-trust`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
		{ url: `${SITE_URL}/zen/clarity-scales-across-teams`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
		{ url: `${SITE_URL}/zen/cultivate-systems-dont-rush-code`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
		{ url: `${SITE_URL}/zen/design-for-the-long-term`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
		{ url: `${SITE_URL}/zen/less-code-more-intention`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
		{ url: `${SITE_URL}/zen/prune-systems-with-care`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
		{ url: `${SITE_URL}/zen/understand-before-you-build`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
	];

	// Blog posts
	const blogPages: MetadataRoute.Sitemap = blogs.map((post) => ({
		url: `${SITE_URL}/blog/${post.slug}`,
		lastModified: safeDate(post.publishDate, now),
		changeFrequency: 'weekly' as const,
		priority: 0.8,
	}));

	// Notes
	const notePages: MetadataRoute.Sitemap = notes.map((note) => ({
		url: `${SITE_URL}/notes/${note.slug}`,
		lastModified: safeDate(note.publishDate, now),
		changeFrequency: 'weekly' as const,
		priority: 0.7,
	}));

	// Projects
	const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
		url: `${SITE_URL}/projects/${project.slug}`,
		lastModified: safeDate(project.publishDate, now),
		changeFrequency: 'monthly' as const,
		priority: 0.7,
	}));

	return [...staticPages, ...blogPages, ...notePages, ...projectPages];
}
