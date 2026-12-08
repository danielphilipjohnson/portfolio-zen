import path from 'path';
import fs from 'fs';
import matter from 'gray-matter';
import { getAllBlogs } from './blogs/getAllBlogs.js';

const BASE_URL = 'https://danielphilipjohnson.com';

// NOTE: sitemap.xml is now generated dynamically via src/app/sitemap.ts (Next.js App Router).
// This script only regenerates llms.txt.

const LLMS_PAGES = [
	{ path: '/', title: 'Home', description: 'Portfolio overview and selected work' },
	{ path: '/about', title: 'About', description: 'Background, experience and approach' },
	{ path: '/projects', title: 'Projects', description: 'Selected projects and case studies' },
	{
		path: '/blog',
		title: 'Blog',
		description: 'All articles on frontend architecture, web performance and engineering principles'
	},
	{ path: '/notes', title: 'Notes', description: 'Short engineering notes' },
	{ path: '/engineering', title: 'Engineering', description: 'Engineering guides' },
	{ path: '/mcp', title: 'MCP', description: 'Model Context Protocol explained with analogies' },
	{ path: '/mcp/deep-dive', title: 'MCP Deep Dive', description: 'Deeper look at the Model Context Protocol' },
	{ path: '/zen', title: 'Zen', description: 'Zen principles applied to software craft' },
	{ path: '/tao', title: 'Tao', description: 'The Tao of Programming' },
	{ path: '/now', title: 'Now', description: 'What Daniel is currently working on' },
	{ path: '/social', title: 'Social', description: 'Links and profiles' },
	{ path: '/contact', title: 'Contact', description: 'How to get in touch' },
	{
		path: '/privacy',
		title: 'Privacy Policy',
		description:
			'How this site handles data: no analytics, no tracking cookies, no ads'
	}
];

async function generateLlmsTxt() {
	const lines = [];
	lines.push('# Daniel Philip Johnson');
	lines.push('');
	lines.push(
		'> Senior Frontend Engineer specialising in frontend architecture, web performance and calm, maintainable systems. Currently at Loan.co.uk. This file is a markdown index of the site for AI agents.'
	);
	lines.push('');
	lines.push('## Pages');
	lines.push('');
	for (const page of LLMS_PAGES) {
		lines.push(`- [${page.title}](${BASE_URL}${page.path}): ${page.description}`);
	}

	try {
		const notesDir = path.resolve('content/notes');
		const noteFiles = fs
			.readdirSync(notesDir)
			.filter((file) => file.endsWith('.mdx'));
		if (noteFiles.length > 0) {
			lines.push('', '## Notes', '');
			for (const file of noteFiles) {
				const slug = file.replace(/\.mdx$/, '');
				let title = slug;
				try {
					const { data } = matter(
						fs.readFileSync(path.join(notesDir, file), 'utf8')
					);
					if (data.title) title = data.title;
				} catch {
					// fall back to slug as title
				}
				lines.push(`- [${title}](${BASE_URL}/notes/${slug}) ([markdown](${BASE_URL}/notes/${slug}.md))`);
			}
		}
	} catch {
		// notes directory might not exist
	}

	const blogPosts = await getAllBlogs();
	if (blogPosts.length > 0) {
		lines.push('', '## Blog posts', '');
		for (const post of blogPosts) {
			lines.push(`- [${post.title}](${BASE_URL}/blog/${post.slug}) ([markdown](${BASE_URL}/blog/${post.slug}.md))`);
		}
	}

	fs.writeFileSync(path.resolve('public', 'llms.txt'), lines.join('\n') + '\n');

	console.log('✅ llms.txt generated');
}

generateLlmsTxt().catch(console.error);
