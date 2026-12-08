import Container from '../ui/Container';
import Link from 'next/link';
import Text from '../ui/Text';
import { ExternalLink } from '../ui/ExternalLink';
import { ImageCard } from '../ui/ImageCard';


const DeveloperJourney = () => {
	return (
		<section className="py-16 bg-[var(--color-stone-100)]" aria-label="Developer Journey">
			<Container>
				<header className="flex items-center pb-4 mb-8 border-b border-[var(--color-stone-200)]">
					<span className="mr-3 text-2xl" role="img" aria-label="Notebook">📔</span>
					<Text variant="h2" weight="light" className="text-[var(--color-stone-800)]">
						My Developer Journey
					</Text>
				</header>

				<article className="flex flex-col gap-8 mb-12 lg:flex-row">
					<div className="lg:w-1/4">
						<ImageCard
							src="/images/about/about-kid.webp"
							alt="4 year old Daniel Johnson playing in the garden"
							caption="4 year old Daniel Johnson playing in the garden"
						/>
					</div>

					<div className="lg:w-3/4">
						<div className="mb-6 text-[var(--color-stone-700)]">
							<Text variant="body" weight="medium" className="mb-4 text-stone-900">
								When did I discover programming:
							</Text>
							<Text variant="body" className="mb-4 text-stone-900">
								As a child, my mother would type code from a manual into our{" "}
								<ExternalLink href="https://en.wikipedia.org/wiki/Commodore_64">
									Commodore 64
								</ExternalLink>{" "}
								to make games run. The first one I remember was{" "}
								<ExternalLink href="https://www.retrogamer.net/retro_games80/blue-meanies-from-outer-space/">
									Blue Meanies from Outer Space
								</ExternalLink>
								. That early exposure sparked a lifelong curiosity about how software works.
							</Text>
							<Text variant="body" className="mt-4 text-stone-900">
								My first PC was a Packard Bell running Windows Vista — which broke so often it pushed me to
								try{" "}
								<ExternalLink href="https://wiki.ubuntu.com/JauntyJackalope">
									Ubuntu 9.04
								</ExternalLink>
								. I&apos;ve used Linux (KDE) ever since. From XNA game dev in C# to Python data analysis in
								college, I eventually found my calling in web development with JavaScript and React.
							</Text>
						</div>

						<div className="inline-block px-6 py-4 mb-6 border-l-2 bg-[var(--color-stone-100)] border-[var(--color-moss-500)]">
							<div className="flex items-center">
								<span className="mr-2" role="img" aria-label="Pointing right">👉</span>
								<Text variant="body" className="text-stone-900">
									If you want to know more about me:
									<Link
										href="/about/my-story"
										className="ml-2 font-medium transition-colors text-[var(--color-moss-600)]"
									>
										Read my story
									</Link>
								</Text>
							</div>
						</div>
					</div>
				</article>

				<article className="flex flex-col gap-8 mb-12 lg:flex-row">
					<div className="order-2 lg:w-3/4 lg:order-1">
						<div className="relative leading-relaxed text-stone-900">
							<Text variant="body" className="mb-4">
								Growing up in Cornwall, I bought my first PC in 2008 — a Packard Bell iMedia x2414 running{" "}
								<ExternalLink href="https://en.wikipedia.org/wiki/Windows_Vista">
									Windows Vista
								</ExternalLink>
								. When Windows broke, I switched to{" "}
								<ExternalLink href="https://wiki.ubuntu.com/JauntyJackalope">
									Ubuntu 9.04 (Jaunty Jackalope)
								</ExternalLink>{" "}
								and never looked back. I later experimented with{" "}
								<ExternalLink href="https://en.wikipedia.org/wiki/Microsoft_XNA_Game_Studio">
									XNA Game Studio
								</ExternalLink>{" "}
								and C#, ran an Ubuntu server, and used Python with pandas/NumPy during my final year of study.
							</Text>

							<Text variant="body">
								That path led me to web development — and I&apos;ve loved building with JavaScript and React ever since.
							</Text>
						</div>
					</div>

					<div className="order-1 lg:w-1/4 lg:order-2">
						<ImageCard
							src="/images/about/about-moving.webp"
							alt="A selfie of me with the sea the st ives sea behind."
							caption="Moving to Cornwall"
						/>

						<div className="hidden mt-8 ml-4 lg:block">
							<div className="w-px h-48 ml-4 bg-[var(--color-moss-300)]"></div>
							<div
								className="flex items-center justify-center w-8 h-8 text-sm rounded-full bg-[var(--color-moss-50)] text-[var(--color-moss-700)] border border-[var(--color-moss-300)]"
							>
								Now
							</div>
						</div>
					</div>
				</article>

				<div className="max-w-2xl p-6 text-center border-l-2 bg-[var(--color-stone-100)] border-[var(--color-clay-400)]">
					<Text variant="quote">
						My journey in technology has been like cultivating a bonsai—starting with small, careful steps and gradually shaping a path of continuous learning and growth. Each experience has been a deliberate cut, each technology a new branch, all coming together to form something meaningful and purposeful.
					</Text>
				</div>
			</Container>
		</section>
	);
};

export default DeveloperJourney;