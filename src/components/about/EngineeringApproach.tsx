import Container from '../ui/Container';
import Text from '../ui/Text';
import Link from 'next/link';

const pillars = [
	{
		title: 'Frontend architecture & system design',
		body: 'I design frontend systems the way you\u2019d design a backend: clear boundaries, explicit data flow, published contracts between domains. At Loan.co.uk I migrated a legacy Create React App to Next.js App Router with React Server Components, defining server/client boundaries, caching rules, and rendering patterns that cut load times by 45%. At IDHL I built PWAs on RSC with structured hydration boundaries and documented the patterns in Storybook so teams could reuse them.',
	},
	{
		title: 'Security, accessibility & maintainability',
		body: 'I treat these as engineering requirements, not afterthoughts. I reduced 400+ CVEs to 12 through dependency governance and audit logging baked into React/Next.js interaction flows. My design system is token-driven and WCAG 2.1 AA compliant. And I write code to be deleted — clear naming, small modules, and docs that explain why a decision was made, not just what it does.',
	},
	{
		title: 'Technical ownership & collaboration',
		body: 'I own outcomes end-to-end: from problem framing through architecture, implementation, and production. But ownership doesn\u2019t mean working alone — I collaborate with design on feasibility and performance trade-offs, with product on what actually moves the needle, and I write ADRs so decisions are visible and reversible. The best systems I\u2019ve shipped were the ones where the whole team understood the "why".',
	},
	{
		title: 'Developer experience & engineering standards',
		body: 'I\u2019ve codified team standards into CI gates — lint, type-check, and test enforcement that autofixes on merge, so the pipeline wins the argument instead of a person. At Loan.co.uk I built a unified platform: Zod-powered form engines, typed API clients, TanStack Query data-fetching primitives, and feature-flagging — reducing UI inconsistency by 75% and making delivery safer and faster for everyone.',
	},
];

const EngineeringApproach = () => {
	return (
		<section className="py-16 bg-[var(--color-stone-50)]" aria-label="Engineering approach">
			<Container>
				<header className="pb-4 mb-10 border-b border-[var(--color-stone-200)]">
					<Text variant="h2" weight="light" className="text-[var(--color-stone-800)]">
						How I approach engineering
					</Text>
					<Text variant="body" className="mt-3 max-w-2xl text-[var(--color-stone-700)]">
						My philosophy is calm, deliberate engineering — prune complexity, make systems clear, and build
						things that last.{' '}
						<Link href="/zen" className="font-medium text-[var(--color-moss-600)] hover:underline">
							Read my full engineering principles
						</Link>
					</Text>
				</header>

				<div className="grid grid-cols-1 gap-8 md:grid-cols-2">
					{pillars.map((pillar) => (
						<div key={pillar.title}>
							<Text as="h3" variant="h4" weight="medium" className="mb-3 text-[var(--color-moss-700)]">
								{pillar.title}
							</Text>
							<Text variant="body" className="text-[var(--color-stone-700)]">
								{pillar.body}
							</Text>
						</div>
					))}
				</div>

				<div className="grid grid-cols-2 gap-4 mt-12 sm:grid-cols-4">
					{[
						{ value: '45%', label: 'faster app load' },
						{ value: '75%', label: 'less UI inconsistency' },
						{ value: '400→12', label: 'CVEs reduced' },
						{ value: 'WCAG 2.1 AA', label: 'design system' },
					].map((m) => (
						<div key={m.label} className="px-4 py-3 text-center border bg-white border-[var(--color-stone-200)]">
							<Text as="div" variant="h4" weight="medium" className="text-[var(--color-moss-700)]">
								{m.value}
							</Text>
							<Text as="div" variant="caption" className="text-[var(--color-stone-600)]">
								{m.label}
							</Text>
						</div>
					))}
				</div>
			</Container>
		</section>
	);
};

export default EngineeringApproach;
