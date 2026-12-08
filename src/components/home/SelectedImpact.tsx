import Text from "@/components/ui/Text"
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';

const cards = [
	{
		title: "Next.js migration at scale",
		metric: "45% faster loads",
		body: "Migrated a legacy Create React App to Next.js App Router with React Server Components, introducing server/client boundaries, caching rules, and parallel data fetching. Cut application load time by 45% and established a scalable foundation for future features.",
		focus: "Next.js App Router, RSC, server-first rendering, cache boundaries, bundle analysis, code-splitting.",
	},
	{
		title: "Deterministic mortgage task engine",
		metric: "Predictable state flow",
		body: "Engineered a Zustand-based task engine unifying multi-source task data — uploads, fact-find, credit checks, document reads, debt consolidation — into a single predictable flow. Improved correctness and reliability for advisors and customers across complex mortgage journeys.",
		focus: "Zustand, state architecture, multi-source data unification, mortgage lending workflows.",
	},
	{
		title: "AI-powered customer chat",
		metric: "Streaming + optimistic UI",
		body: "Designed and shipped an AI chat interface with real-time streaming, optimistic updates, and state-machine-driven UI flows — delivering a fast, reliable support experience in a regulated fintech environment.",
		focus: "LLM streaming, optimistic updates, state machines, Socket.IO, fintech UX.",
	},
	{
		title: "Frontend platform & design system",
		metric: "75% less UI inconsistency",
		body: "Built a unified frontend platform: token-driven design system in Storybook (WCAG 2.1 AA), feature-flagging, Zod-powered form engines, analytics middleware, and typed API clients. Reduced UI inconsistency by 75% and increased developer velocity across teams.",
		focus: "Design tokens, Storybook, WCAG 2.1 AA, Zod, TanStack Query, feature flags, typed API clients.",
	},
	{
		title: "Security & compliance hardening",
		metric: "400+ → 12 CVEs",
		body: "Spearheaded frontend security: reduced 400+ CVEs to 12 through dependency governance, audit logging in React/Next.js interaction flows, and enforced security headers across all routes.",
		focus: "Dependency governance, audit logging, security headers, CVE remediation, regulated environments.",
	},
	{
		title: "Engineering culture & standards",
		metric: "Safer, faster delivery",
		body: "Defined coding standards, frontend conventions, architectural guidelines, and documentation practices. Improved review consistency, onboarding speed, and long-term maintainability across the engineering team.",
		focus: "Frontend standards, code review practices, documentation, mentoring, DX.",
	},
];

const SelectedImpact = () => {
	return (
		<Container>
				<div className="max-w-2xl mb-12">
					<Text
						as="h2"
						variant="h2"
						weight="light"
						className="mb-6 text-stone-800"
					>
						Selected impact
					</Text>
					<Text
						variant="body"
						weight="light"
						className="text-stone-700"
					>
						Concrete outcomes from my time at Loan.co.uk and beyond — each backed by measurable results in performance, security, reliability, and developer experience.
					</Text>
				</div>

				<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{cards.map((card) => (
						<Card key={card.title}>
							<div className="flex items-start justify-between mb-3">
								<Text
									as="h3"
									variant="h5"
									weight="medium"
									className="text-moss-700"
								>
									{card.title}
								</Text>
								<span className="ml-3 shrink-0 px-2 py-0.5 text-xs font-medium rounded-sm bg-[color:var(--color-moss-100)] text-[color:var(--color-moss-800)]">
									{card.metric}
								</span>
							</div>
							<Text
								variant="body-sm"
								weight="light"
								className="mb-3 text-stone-600"
							>
								{card.body}
							</Text>
							<Text
								variant="caption"
								weight="medium"
								className="text-stone-500"
							>
								<strong className="text-stone-700">Tech:</strong> {card.focus}
							</Text>
						</Card>
					))}
				</div>
		</Container>
	);
};

export default SelectedImpact;
