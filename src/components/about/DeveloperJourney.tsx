import Container from '../ui/Container';
import Text from '../ui/Text';
import { ExternalLink } from '../ui/ExternalLink';
import { ImageCard } from '../ui/ImageCard';

const careerSteps = [
	{ period: '2019–2020', role: 'Freelance React Developer', detail: 'Custom React frontends and automated data workflows for clients — first taste of shipping production code.' },
	{ period: '2020–2021', role: 'Founding Engineer, codecareer.io', detail: 'Built a job board from zero: search, filters, pagination, 3,000+ daily listings, Python automation pulling from 5+ APIs — page loads under 1.2s.' },
	{ period: '2021–2023', role: 'Fullstack Developer, hiyield', detail: 'Headless eCommerce with React/Next.js + GraphQL + Prismic, rebuilt a WordPress platform into JAMstack, Google Cloud pipelines processing 2M+ records/quarter.' },
	{ period: '2023–2024', role: 'Frontend Engineer, IDHL', detail: 'Defined React/Next.js architectural foundations for enterprise BigCommerce platforms, built PWAs with React Server Components, cut integration overhead by 55%.' },
	{ period: '2024–now', role: 'Senior Frontend Engineer, Loan.co.uk', detail: 'Migrated legacy CRA to Next.js App Router, built a deterministic Zustand task engine for mortgage journeys, shipped AI chat with streaming, cut load times 45%, reduced 400+ CVEs to 12.' },
];

const DeveloperJourney = () => {
	return (
		<section className="py-16 bg-[var(--color-stone-100)]" aria-label="Developer Journey">
			<Container>
				<header className="pb-4 mb-10 border-b border-[var(--color-stone-200)]">
					<Text variant="h2" weight="light" className="text-[var(--color-stone-800)]">
						My Developer Journey
					</Text>
				</header>

				<div className="flex flex-col gap-8 mb-10 lg:flex-row lg:gap-12">
					<div className="lg:w-1/4 lg:shrink-0">
						<ImageCard
							src="/images/about/about-kid.webp"
							alt="Daniel as a child in the garden, Cornwall"
							caption="Growing up in Cornwall"
						/>
					</div>
					<div className="lg:w-3/4 space-y-5">
						<Text variant="body" className="text-stone-900">
							My mum would type code from a manual into our{' '}
							<ExternalLink href="https://en.wikipedia.org/wiki/Commodore_64">Commodore 64</ExternalLink>{' '}
							to make games run. The first one I remember was{' '}
							<ExternalLink href="https://www.retrogamer.net/retro_games80/blue-meanies-from-outer-space/">Blue Meanies from Outer Space</ExternalLink>.
							Watching a few lines of typed code turn into something that moved on screen — that was the moment I realised software is just instructions, and anyone can write them.
						</Text>

						<Text variant="body" className="text-stone-900">
							That curiosity stayed with me. I studied Psychology at the University of Plymouth — neuroscience, motivation, how people think and learn — which taught me how to understand people. But I kept wanting to build things, so I taught myself to code the slow way: night shifts after retail and cleaning work, redoing FreeCodeCamp exercises after hours until the patterns stuck.
						</Text>

						<Text variant="body" className="text-stone-900">
							My first PC — a Packard Bell running Windows Vista, bought in 2008 after a summer of cleaning hotels with my mum — broke one evening. With no other device to look up the fix, I asked what the alternative was. The answer was{' '}
							<ExternalLink href="https://wiki.ubuntu.com/JauntyJackalope">Ubuntu 9.04</ExternalLink>, ordered on a disc by post. They also sent me Ubuntu Server, and that&apos;s where I got started building web servers and hosting my own websites. I&apos;ve used Linux with KDE ever since. That detour shaped how I think about systems: understand the problem before reaching for the tool.
						</Text>

						<Text variant="body" className="text-stone-900">
							With that foundation I started taking on real work. Freelance projects paid the bills from 2019, and each role after that raised the stakes — from a startup job board to enterprise commerce platforms to fintech at scale:
						</Text>
					</div>
				</div>

				<div className="max-w-3xl mt-8 ml-4 md:ml-0">
					<div className="relative">
						<div className="absolute top-0 bottom-0 w-px -left-px bg-[var(--color-moss-300)]" />
						{careerSteps.map((step) => (
							<div key={step.period} className="relative pb-6 pl-6 last:pb-0">
								<div className="absolute top-1.5 -left-[5px] w-2.5 h-2.5 rounded-full bg-[var(--color-moss-500)]" />
								<Text variant="caption" weight="medium" className="text-[var(--color-moss-700)]">
									{step.period}
								</Text>
								<Text variant="body-sm" weight="medium" className="text-stone-900">
									{step.role}
								</Text>
								<Text variant="body-sm" className="text-stone-700">
									{step.detail}
								</Text>
							</div>
						))}
					</div>
				</div>

				<div className="max-w-3xl mt-10">
					<Text variant="body" className="text-stone-900">
						Early on I cared about shipping features. Over time my focus shifted to the systems underneath — architecture, performance, design systems, developer experience — and to the people who build them. Now I spend as much time on technical direction, mentoring, and standards as on code. That evolution is deliberate: Tech Lead level by 2027, Staff Engineer in 2028, and a Principal or Head of Engineering path from 2029. The biggest impact I can have is through clearer systems and stronger teams, not just my own output.
					</Text>
				</div>
			</Container>
		</section>
	);
};

export default DeveloperJourney;
