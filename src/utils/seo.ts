import { OG_PATH, SITE_URL } from '@/lib/constants';

export type SeoPagePath =
	| '/'
	| '/about'
	| '/projects'
	| '/blog'
	| '/contact'
	| '/engineering'
	| '/engineering/frontend-architecture'
	| '/zen'
	| '/mcp'
	| '/zen/cultivate-systems-dont-rush-code'
	| '/zen/less-code-more-intention'
	| '/zen/prune-systems-with-care'
	| '/zen/understand-before-you-build'
	| '/zen/calm-software-builds-trust'
	| '/zen/design-for-the-long-term'
	| '/zen/clarity-scales-across-teams'
	| '/blog/tag/web-performance'
	| '/blog/tag/frontend-architecture'
	| '/blog/tag/engineering-principles'
	| '/blog/tag/fintech'
	| '/tao'
	| '/social'
	| '/now'
	| '/notes'
	| '/privacy';

export interface SEOData {
	title: string;
	description: string;
	keywords: string[];
	openGraph: {
		title: string;
		description: string;
		images: { url: string }[];
		type: 'website' | 'profile' | 'article';
		url?: string;
	};
}



export function getPageSEO(pathname: string): SEOData {
	const pages: Record<SeoPagePath, SEOData> = {
		'/': {
			title: 'Daniel Philip Johnson | Senior Frontend Engineer',
			description: 'Senior Frontend Engineer at Loan.co.uk specialising in frontend architecture, performance, and high-trust fintech products. React, Next.js, TypeScript — 45% faster loads, 400+ CVEs reduced to 12.',
			keywords: ['senior frontend engineer', 'frontend architecture', 'React', 'Next.js', 'TypeScript', 'fintech', 'web performance', 'design systems', 'Loan.co.uk', 'mortgage lending'],
			openGraph: {
				title: 'Daniel Philip Johnson | Senior Frontend Engineer',
				description: 'Senior Frontend Engineer at Loan.co.uk — frontend architecture, performance, and high-trust fintech products. React, Next.js, TypeScript.',
				images: [{ url: OG_PATH.HOME }],
				type: 'website',
				url: `${SITE_URL}`,
			},
		},
		'/about': {
			title: 'About Daniel Johnson | Senior Frontend Engineer',
			description: 'Learn more about Daniel Philip Johnson, a senior frontend engineer with expertise in frontend technologies and a passion for creating elegant user experiences.',
			keywords: ['about Daniel Johnson', 'developer biography', 'software engineer', 'React developer', 'web developer background'],
			openGraph: {
				title: 'About Daniel Johnson | Senior Frontend Engineer',
				description: 'Learn more about Daniel Philip Johnson, a senior frontend engineer with expertise in frontend technologies and a passion for creating elegant user experiences.',
				images: [{ url: OG_PATH.ABOUT }],
				type: 'profile',
				url: `${SITE_URL}/about`,
			},
		},
		'/projects': {
			title: 'Projects | Daniel Johnson - Senior Frontend Engineer',
			description: 'Explore my portfolio of web development projects using React, Next.js, Node.js, and other modern technologies.',
			keywords: ['web development projects', 'React applications', 'Next.js website', 'developer portfolio', 'coding projects'],
			openGraph: {
				title: 'Projects | Daniel Johnson - Senior Frontend Engineer',
				description: 'Explore my portfolio of web development projects using React, Next.js, Node.js, and other modern technologies.',
				images: [{ url: OG_PATH.PROJECTS }],
				type: 'website',
				url: `${SITE_URL}/projects`,
			},
		},
		'/blog': {
			title: 'Blog | Daniel Johnson - Senior Frontend Engineer',
			description: 'Thoughts, tutorials and insights on frontend development, React, JavaScript, and modern web technologies.',
			keywords: ['developer blog', 'React tutorials', 'JavaScript tips', 'web development articles', 'coding tutorials'],
			openGraph: {
				title: 'Blog | Daniel Johnson - Senior Frontend Engineer',
				description: 'Thoughts, tutorials and insights on frontend development, React, JavaScript, and modern web technologies.',
				images: [{ url: OG_PATH.BLOG }],
				type: 'website',
				url: `${SITE_URL}/blog`,
			},
		},
		'/blog/tag/fintech': {
			title: 'Fintech | Daniel Johnson',
			description: 'Fintech frontend engineering: customer application journeys, internal dashboards, web performance, data freshness, caching strategies, and architecture trade-offs in regulated financial products.',
			keywords: [
				'fintech frontend',
				'fintech engineering',
				'frontend architecture fintech',
				'customer application journeys',
				'financial dashboards',
				'data freshness',
				'compliance aware ux',
				'fintech performance',
			],
			openGraph: {
				title: 'Fintech',
				description: 'Frontend engineering for financial products where trust, accuracy, and timing are foundational.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'website',
				url: `${SITE_URL}/blog/tag/fintech`,
			},
		},
		'/blog/tag/engineering-principles': {
			title: 'Engineering Principles | Daniel Johnson',
			description: 'Engineering principles for production software: performance architecture, system design trade-offs, and engineering judgement.',
			keywords: [
				'engineering principles',
				'engineering judgement',
				'system design',
				'trade-off thinking',
				'production thinking',
				'software architecture principles',
			],
			openGraph: {
				title: 'Engineering Principles',
				description: 'Heuristics and principles for engineering judgement in production systems.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'website',
				url: `${SITE_URL}/blog/tag/engineering-principles`,
			},
		},
		'/blog/tag/frontend-architecture': {
			title: 'Frontend Architecture | Daniel Johnson',
			description: 'Frontend system design, React architecture, performance architecture, state management, and architectural patterns for production frontend applications.',
			keywords: [
				'frontend architecture',
				'frontend system design',
				'react architecture',
				'component design',
				'state management',
				'frontend performance architecture',
				'design systems',
				'frontend complexity',
				'technical debt frontend',
				'frontend architecture decisions',
			],
			openGraph: {
				title: 'Frontend Architecture',
				description: 'Engineering judgement for frontend systems at scale.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'website',
				url: `${SITE_URL}/blog/tag/frontend-architecture`,
			},
		},
		'/blog/tag/web-performance': {
			title: 'Web Performance | Daniel Johnson',
			description: 'Frontend performance engineering: elimination, efficiency, and scheduling. Articles on making systems faster and understanding user-facing work.',
			keywords: [
				'web performance',
				'frontend performance',
				'performance architecture',
				'elimination efficiency scheduling',
				'core web vitals',
				'bundle optimization',
				'rendering performance',
			],
			openGraph: {
				title: 'Web Performance',
				description: 'Elimination, efficiency, and scheduling — a model for frontend performance architecture.',
				images: [{ url: OG_PATH.BLOG }],
				type: 'website',
				url: `${SITE_URL}/blog/tag/web-performance`,
			},
		},
		'/contact': {
			title: 'Contact | Daniel Johnson - Senior Frontend Engineer',
			description: 'Get in touch with Daniel Philip Johnson for project inquiries, collaborations, or questions about web development.',
			keywords: ['contact developer', 'hire React developer', 'frontend developer contact', 'web development services'],
			openGraph: {
				title: 'Contact | Daniel Johnson - Senior Frontend Engineer',
				description: 'Get in touch with Daniel Philip Johnson for project inquiries, collaborations, or questions about web development.',
				images: [{ url: OG_PATH.CONTACT }],
				type: 'website',
				url: `${SITE_URL}/contact`,
			},
		}, '/engineering/frontend-architecture': {
			title: 'Frontend Architecture | Daniel Johnson',
			description: 'Scalable frontend architecture patterns, design systems, component design, and platform thinking for production web applications at scale.',
			keywords: [
				'frontend architecture',
				'design systems',
				'component design',
				'scalable frontend',
				'React architecture',
				'Next.js patterns',
				'frontend platform',
				'web application architecture',
				'frontend system design',
				'UI architecture',
			],
			openGraph: {
				title: 'Frontend Architecture',
				description: 'Patterns, principles, and systems thinking for frontend at scale.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'website',
				url: `${SITE_URL}/engineering/frontend-architecture`,
			},
		}, '/engineering': {
			title: 'Software Architecture, AI Systems & Frontend Architecture | Daniel Johnson',
			description: 'Engineering articles on software architecture, AI systems, AI security, frontend architecture, and distributed systems. Learn how modern production systems are designed.',
			keywords: [
				'software architecture',
				'system design',
				'ai systems architecture',
				'ai security engineering',
				'frontend architecture',
				'distributed systems design',
				'llm architecture',
				'rag architecture',
				'engineering blog',
				'production systems',
				'software system design'
			],
			openGraph: {
				title: 'Software Architecture, AI Systems & Frontend Architecture',
				description: 'Deep dives into software architecture, AI systems, frontend platforms, and distributed system design.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'website',
				url: `${SITE_URL}/engineering`,
			},
		},
		'/mcp': {
			title: 'MCP Deep Dive | Daniel Johnson',
			description: 'A practical deep dive into Model Context Protocol (MCP): architecture, threat model, use cases, and expert concepts.',
			keywords: ['mcp', 'model context protocol', 'ai tools', 'llm architecture', 'agent engineering'],
			openGraph: {
				title: 'MCP Deep Dive | Daniel Johnson',
				description: 'Model Context Protocol explained from a systems and product engineering perspective.',
				images: [{ url: OG_PATH.HOME }],
				type: 'website',
				url: `${SITE_URL}/mcp`,
			},
		},
		'/zen': {
			title: 'Zen of Software Engineering | Daniel Johnson',
			description: 'A curated set of principles for calm software engineering: clarity, maintainability, and long-term system design.',
			keywords: [
				'zen of software engineering',
				'calm software engineering',
				'software architecture principles',
				'maintainable systems',
				'engineering philosophy',
			],
			openGraph: {
				title: 'Zen of Software Engineering',
				description: 'Principles for building software with clarity, intention, and long-term resilience.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'website',
				url: `${SITE_URL}/zen`,
			},
		},
		'/zen/cultivate-systems-dont-rush-code': {
			title: "Cultivate Systems, Don't Rush Code | Daniel Johnson",
			description: 'Principle 1 of calm software engineering: how long-term cultivation, architectural pruning, and deliberate system design create software that ages well.',
			keywords: [
				'software architecture',
				'engineering philosophy',
				'calm software',
				'long term system design',
				'maintainable software',
				'technical debt',
				'bonsai software metaphor',
			],
			openGraph: {
				title: "Cultivate Systems, Don't Rush Code",
				description: 'A deep dive into Principle 1: software systems should be cultivated over time, not rushed into complexity.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'article',
				url: `${SITE_URL}/zen/cultivate-systems-dont-rush-code`,
			},
		},
		'/zen/less-code-more-intention': {
			title: 'Less Code. More Intention. | Daniel Johnson',
			description: 'Principle 2 of calm software engineering: reduce cognitive load, avoid premature abstraction, and design intentional systems that scale.',
			keywords: [
				'less code more intention',
				'software architecture',
				'engineering clarity',
				'cognitive load in software',
				'over abstraction',
				'maintainable systems',
				'calm software engineering',
			],
			openGraph: {
				title: 'Less Code. More Intention.',
				description: 'A deep dive into Principle 2: intentional architecture, lower surface area, and clearer systems.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'article',
				url: `${SITE_URL}/zen/less-code-more-intention`,
			},
		},
		'/zen/prune-systems-with-care': {
			title: 'Prune Systems with Care | Daniel Johnson',
			description: 'Principle 3 of calm software engineering: reduce complexity through continuous refactoring, pruning abstractions, and deliberate maintenance.',
			keywords: [
				'prune systems with care',
				'software refactoring',
				'technical debt',
				'software architecture maintenance',
				'remove unnecessary abstraction',
				'calm software engineering',
				'codebase stewardship',
			],
			openGraph: {
				title: 'Prune Systems with Care',
				description: 'A deep dive into Principle 3: why simplification, refactoring, and pruning keep systems healthy.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'article',
				url: `${SITE_URL}/zen/prune-systems-with-care`,
			},
		},
		'/zen/understand-before-you-build': {
			title: 'Understand Before You Build | Daniel Johnson',
			description: 'Principle 4 of calm software engineering: clarify constraints and trade-offs before implementation to avoid fragile architecture.',
			keywords: [
				'understand before you build',
				'software architecture tradeoffs',
				'system design thinking',
				'engineering constraints',
				'design before implementation',
				'calm software engineering',
			],
			openGraph: {
				title: 'Understand Before You Build',
				description: 'A deep dive into Principle 4: stillness before action, explicit trade-offs, and deliberate architecture.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'article',
				url: `${SITE_URL}/zen/understand-before-you-build`,
			},
		},
		'/zen/calm-software-builds-trust': {
			title: 'Calm Software Builds Trust | Daniel Johnson',
			description: 'Principle 5 of calm software engineering: predictable behavior, resilient interfaces, and frontend architecture that builds user trust.',
			keywords: [
				'calm software builds trust',
				'frontend architecture',
				'predictable interfaces',
				'resilient ui design',
				'user trust in software',
				'design systems consistency',
				'calm software engineering',
			],
			openGraph: {
				title: 'Calm Software Builds Trust',
				description: 'A deep dive into Principle 5: how predictable and resilient software experiences create user confidence.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'article',
				url: `${SITE_URL}/zen/calm-software-builds-trust`,
			},
		},
		'/zen/design-for-the-long-term': {
			title: 'Design for the Long Term | Daniel Johnson',
			description: 'Principle 6 of calm software engineering: build systems that adapt across years through maintainable architecture and long-term design thinking.',
			keywords: [
				'design for the long term',
				'long term software architecture',
				'maintainable systems',
				'software longevity',
				'architectural sustainability',
				'engineering for growth',
				'calm software engineering',
			],
			openGraph: {
				title: 'Design for the Long Term',
				description: 'A deep dive into Principle 6: longevity, maintainability, and architecture that ages well.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'article',
				url: `${SITE_URL}/zen/design-for-the-long-term`,
			},
		},
		'/tao': {
			title: 'Tao of Software Engineering | Daniel Johnson',
			description: 'Guiding principles for building software with clarity, intention, and resilience. Simplicity, modularity, and long-term thinking in software architecture.',
			keywords: [
				'software engineering principles',
				'engineering tao',
				'software architecture philosophy',
				'engineering principles',
				'coding principles',
				'software craftsmanship',
				'system design principles',
				'engineering clarity',
			],
			openGraph: {
				title: 'Tao of Software Engineering',
				description: 'Guiding principles for building software with clarity, intention, and resilience.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'website',
				url: `${SITE_URL}/tao`,
			},
		},
		'/social': {
			title: 'Daniel Philip Johnson | Links',
			description: 'Connect with Daniel Philip Johnson - Senior Frontend Engineer. GitHub, LinkedIn, Bluesky, Instagram and more.',
			keywords: ['Daniel Johnson links', 'developer social links', 'GitHub Daniel Johnson', 'LinkedIn Daniel Johnson', 'senior frontend engineer contact'],
			openGraph: {
				title: 'Daniel Philip Johnson | Links',
				description: 'Connect with Daniel Philip Johnson - Senior Frontend Engineer.',
				images: [{ url: OG_PATH.HOME }],
				type: 'profile',
				url: `${SITE_URL}/social`,
			},
		},
		'/now': {
			title: 'Now | Daniel Philip Johnson',
			description: 'What Daniel Philip Johnson is currently focused on — professional priorities, projects, reading, and routines.',
			keywords: ['now page', 'developer now', 'what I am doing now', 'Daniel Johnson current focus', 'nownownow'],
			openGraph: {
				title: 'Now | Daniel Philip Johnson',
				description: 'What I&apos;m currently focused on — professional priorities, projects, reading, and routines.',
				images: [{ url: OG_PATH.HOME }],
				type: 'profile',
				url: `${SITE_URL}/now`,
			},
		},
		'/notes': {
			title: 'Notes | Daniel Philip Johnson',
			description: 'Short, informal pieces on frontend architecture, engineering craft, and systems thinking.',
			keywords: ['engineering notes', 'frontend architecture notes', 'systems thinking', 'technical notes', 'developer notes'],
			openGraph: {
				title: 'Notes | Daniel Philip Johnson',
				description: 'Short, informal notes on frontend architecture, engineering craft, and systems thinking.',
				images: [{ url: OG_PATH.HOME }],
				type: 'website',
				url: `${SITE_URL}/notes`,
			},
		},
		'/privacy': {
			title: 'Privacy Policy | Daniel Philip Johnson',
			description: 'How the personal website of Daniel Philip Johnson handles data: no analytics, no tracking cookies, no ads. Cloudflare request logs and email correspondence only.',
			keywords: ['privacy policy', 'data protection', 'no tracking', 'personal website privacy'],
			openGraph: {
				title: 'Privacy Policy | Daniel Philip Johnson',
				description: 'How this site handles data: no analytics, no tracking cookies, no ads.',
				images: [{ url: OG_PATH.HOME }],
				type: 'website',
				url: `${SITE_URL}/privacy`,
			},
		},
		'/zen/clarity-scales-across-teams': {
			title: 'Clarity Scales Across Teams | Daniel Johnson',
			description: 'Principle 7 of calm software engineering: clear architecture and explicit boundaries help teams collaborate and scale without chaos.',
			keywords: [
				'clarity scales across teams',
				'software architecture collaboration',
				'engineering team scalability',
				'system boundaries',
				'software understandability',
				'technical leadership',
				'calm software engineering',
			],
			openGraph: {
				title: 'Clarity Scales Across Teams',
				description: 'A deep dive into Principle 7: architecture that enables collaboration, ownership, and scalable team velocity.',
				images: [{ url: OG_PATH.ENGINEERING }],
				type: 'article',
				url: `${SITE_URL}/zen/clarity-scales-across-teams`,
			},
		},
	};
	return pages[pathname as SeoPagePath];
}
