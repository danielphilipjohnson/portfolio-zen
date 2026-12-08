import Link from 'next/link';
import Container from '../ui/Container';
import Text from '@/components/ui/Text';

const pillars = [
	{
		icon: '🌱',
		title: 'Grow people',
		body: 'Mentoring engineers at every level — from graduates shipping their first work to senior devs stepping into leadership. I want to be remembered for the leaders I developed, not the code I shipped.',
	},
	{
		icon: '🤝',
		title: 'Fund loans',
		body: 'Micro-lending through Kiva and LendWithCare, and speaking as a LendWithCare Speaker Ambassador to community groups — Rotary clubs, schools, church groups — about how microfinance changes lives.',
	},
	{
		icon: '🌳',
		title: 'Grow trees',
		body: 'Volunteering with Forest for Cornwall\u2019s community tree nurseries, growing trees from seed. Some become bonsai — the rest grow full size. Small inputs, outsized impact.',
	},
];

const ZenValuesMission = () => {
	return (
		<section className="py-16 bg-[var(--color-stone-50)]">
			<Container>
				<div className="flex items-center pb-4 mb-8 border-b border-stone-200">
					<span className="mr-3 text-2xl">🏆</span>
					<Text as='h2' variant="h2" className="text-stone-800">
						My Purpose, Values & Direction
					</Text>
				</div>

				<div className="mb-12">
					<div className="relative p-8 bg-[var(--color-stone-100)] border-l-2 border-[var(--color-moss-500)]">
						<Text variant="quote" className="mb-2 text-stone-800">
							&ldquo;My purpose is to cultivate growth in people, teams, and the natural world through learning, thoughtful leadership, and building technology that creates lasting value.&rdquo;
						</Text>
						<Text variant="caption" className="text-stone-600">
							— Daniel Philip Johnson
						</Text>
					</div>
					<Text variant="body" className="mt-6 text-stone-800">
						I know where I came from, I live my values on purpose, and I want to be remembered for the lives I improved and the world I left better — not the code I shipped. At work that shows up as mentoring and engineering standards; outside work it&apos;s three concrete pillars:
					</Text>
				</div>

				<div className="grid grid-cols-1 gap-6 mb-12 md:grid-cols-3">
					{pillars.map((pillar) => (
						<div key={pillar.title} className="p-6 bg-white border border-stone-200">
							<span className="block mb-3 text-3xl">{pillar.icon}</span>
							<Text as="h3" variant="h5" weight="medium" className="mb-2 text-moss-700">
								{pillar.title}
							</Text>
							<Text variant="body-sm" className="text-stone-700">
								{pillar.body}
							</Text>
						</div>
					))}
				</div>

				<div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
					<div className="lg:w-3/4">
						<div className="relative mb-6">
							<div className="absolute top-0 left-0 w-1 h-full rounded-full bg-[color:var(--color-moss-300)]" />
							<div className="pl-6">
								<h3 className="mb-3 text-lg font-medium text-stone-700">
									🎤 Public speaking & communication
								</h3>
								<Text variant="body" className="mb-4 text-stone-800">
									I&apos;m on a structured 3-month speaking plan (Oct 2026 – Jan 2027), delivering talks to two kinds of audience: charity talks about microfinance through LendWithCare, and technical talks at meetups and conferences. The goal is to become the kind of communicator who can stand in any room — Tech Lead level and beyond.
								</Text>
							</div>
						</div>

						<div className="relative mb-6">
							<div className="absolute top-0 left-0 w-1 h-full rounded-full bg-[color:var(--color-moss-300)]" />
							<div className="pl-6">
								<h3 className="mb-3 text-lg font-medium text-stone-700">
									🌍 Languages & accessible education
								</h3>
								<Text variant="body" className="text-stone-800">
									I&apos;m learning Japanese and Spanish to reach past the English-speaking bubble. Most programming education is locked behind language barriers and currency conversion costs — a course priced in dollars can be unaffordable in Peruvian soles. I write openly, share almost all my code on{' '}
									<a href="https://github.com/danielphilipjohnson" className="underline hover:no-underline text-water-600">
										GitHub
									</a>
									, and want to make educational content accessible to as much of the world as possible. If you&apos;d like to help translate tutorials or articles,{' '}
									<Link href="/contact" className="underline hover:no-underline text-water-600">let me know</Link> — I&apos;m happy to give credit.{' '}
									<Link href="/zen" className="underline hover:no-underline text-water-600">Learn more about my engineering philosophy.</Link>
								</Text>
							</div>
						</div>

						<div className="relative">
							<div className="absolute top-0 left-0 w-1 h-full rounded-full bg-[color:var(--color-moss-300)]" />
							<div className="pl-6">
								<h3 className="mb-3 text-lg font-medium text-stone-700">
									🧭 Where I&apos;m heading
								</h3>
								<Text variant="body" className="text-stone-800">
									The path is deliberate: Tech Lead level by 2027, Staff Engineer gate in 2028, then a Principal / Head of Engineering fork in 2029 — with a CTO or founder decision by around 2030–2035. The vehicle isn&apos;t the purpose; the purpose is the impact on people, teams, and places along the way.
								</Text>
							</div>
						</div>
					</div>

					<div className="lg:w-1/4">
						<figure className="relative p-4 bg-white border border-stone-200">
							<div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-moss-300"></div>
							<div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-moss-300"></div>
							<div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-moss-300"></div>
							<div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-moss-300"></div>

							<div className="mb-2">
								<img
									src="/images/about/about-first-day.webp"
									alt="Daniel Johnson wearing a purple face mask on his first day to work"
									className="w-full h-auto"
								/>
							</div>

							<Text variant="caption" className="py-2 text-center text-stone-700">
								My first day as a Frontend Engineer
							</Text>
						</figure>

						<div className="p-4 mt-6 border-l-2 bg-moss-50 border-moss-500">
							<Text variant="quote" className="text-stone-800">
								Every contribution shapes a better future for those seeking knowledge.
							</Text>
						</div>
					</div>
				</div>
			</Container>
		</section>
	);
};

export default ZenValuesMission;
