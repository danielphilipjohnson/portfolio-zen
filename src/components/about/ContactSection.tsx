import Container from '../ui/Container';
import Text from '../ui/Text';
import Link from 'next/link';
import { socialLinks } from '@/data/social-links';

export const ContactSection = () => (
	<section className="py-16 bg-[var(--color-stone-50)]">
		<Container className="max-w-3xl">
			<div className="pb-4 mb-8 border-b border-[var(--color-stone-200)]">
				<Text as="h2" variant="h2" weight="light" className="text-[var(--color-stone-800)]">
					Get in touch
				</Text>
			</div>

			<Text variant="body" className="mb-8 text-[var(--color-stone-700)]">
				Whether it&apos;s a frontend architecture question, a collaboration on a project, or a LendWithCare
				talk for your community group — I&apos;d genuinely like to hear from you.{' '}
				<Link href="/contact" className="font-medium text-[var(--color-moss-600)] hover:underline">
					Use the contact page
				</Link>{' '}
				or find me directly:
			</Text>

			<div className="flex flex-wrap gap-3">
				{socialLinks.map((link) => (
					<a
						key={link.id}
						href={link.url}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border bg-white border-[var(--color-stone-200)] text-[var(--color-stone-700)] hover:border-[var(--color-moss-400)] hover:text-[var(--color-moss-700)] transition-colors"
					>
						{link.icon}
						{link.name}
					</a>
				))}
			</div>
		</Container>
	</section>
);
