import Container from '../ui/Container';
import Text from '../ui/Text';
import Link from 'next/link';

const articles = [
	{
		title: 'Frontend Performance Architecture in Fintech',
		href: '/blog/frontend-performance-architecture-fintech',
		desc: 'Elimination, efficiency, and scheduling — a model for frontend performance in regulated financial products.',
	},
	{
		title: 'Prompt Injection Isn\u2019t a Prompt Problem',
		href: '/blog/prompt-injection-isnt-a-prompt-problem',
		desc: 'Why LLM security failures are system-boundary failures, not input-filtering failures.',
	},
	{
		title: 'Pagination Is a Frontend System Design Problem',
		href: '/blog/pagination-is-a-frontend-system-design-problem',
		desc: 'Cursor vs offset, state ownership, and why pagination reveals architecture decisions.',
	},
];

const projects = [
	{
		title: 'alomcp',
		href: 'https://github.com/danielphilipjohnson/alomcp',
		desc: 'MCP server tooling — Model Context Protocol in practice.',
	},
	{
		title: 'kevri',
		href: 'https://github.com/danielphilipjohnson/kevri',
		desc: 'Experimental frontend project exploring rendering boundaries.',
	},
	{
		title: 'All projects',
		href: '/projects',
		desc: 'Full collection of case studies and experiments.',
	},
];

const SelectedWork = () => {
	return (
		<section className="py-16 bg-[var(--color-stone-100)]" aria-label="Selected work and writing">
			<Container>
				<header className="pb-4 mb-10 border-b border-[var(--color-stone-200)]">
					<Text variant="h2" weight="light" className="text-[var(--color-stone-800)]">
						Selected work & writing
					</Text>
				</header>

				<div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
					<div>
						<Text as="h3" variant="h4" weight="medium" className="mb-4 text-[var(--color-moss-700)]">
							Articles
						</Text>
						<div className="space-y-4">
							{articles.map((a) => (
								<div key={a.href}>
									<Link href={a.href} className="font-medium text-[var(--color-stone-900)] hover:text-[var(--color-moss-600)] hover:underline">
										{a.title}
									</Link>
									<Text variant="body-sm" className="text-[var(--color-stone-700)]">{a.desc}</Text>
								</div>
							))}
							<Link href="/blog" className="inline-block mt-2 text-sm font-medium text-[var(--color-moss-600)] hover:underline">
								All articles →
							</Link>
						</div>
					</div>

					<div>
						<Text as="h3" variant="h4" weight="medium" className="mb-4 text-[var(--color-moss-700)]">
							GitHub
						</Text>
						<div className="space-y-4">
							{projects.map((p) => (
								<div key={p.href}>
									<a href={p.href} target={p.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="font-medium text-[var(--color-stone-900)] hover:text-[var(--color-moss-600)] hover:underline">
										{p.title}
									</a>
									<Text variant="body-sm" className="text-[var(--color-stone-700)]">{p.desc}</Text>
								</div>
							))}
							<a href="https://github.com/danielphilipjohnson" target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-sm font-medium text-[var(--color-moss-600)] hover:underline">
								github.com/danielphilipjohnson →
							</a>
						</div>
					</div>
				</div>
			</Container>
		</section>
	);
};

export default SelectedWork;
