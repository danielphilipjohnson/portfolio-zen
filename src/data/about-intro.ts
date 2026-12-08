import type { SkillCategory } from "@/types/about-intro";
import { AboutInfoItem } from "@/types/about-intro";

export const ABOUT_INFO: AboutInfoItem[] = [
	{ emoji: '😄', label: 'Pronouns', value: 'Him, he, they' },
	{ emoji: '📌', label: 'Location', value: 'Cornwall 🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
	{ emoji: '💼', label: 'Current Role', value: 'Senior Frontend Engineer & Frontend Architect @ Loan.co.uk' },
	{ emoji: '🎓', label: 'Education', value: 'BSc Psychology | University of Plymouth 🏫' },
	{ emoji: '🖥️', label: 'Current Setup', value: 'Kubuntu / Manjaro, KDE Plasma' },
	{ emoji: '🔭', label: 'Hobby', value: 'Building systems from scratch, bonsai, and open source' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
	{
		title: 'Frontend',
		skills: ['React', 'TypeScript', 'TailwindCSS', 'Next.js', 'HTML5', 'CSS3'],
		bgColor: 'bg-[var(--color-moss-50)]',
		textColor: 'text-[var(--color-moss-700)]',
	},
	{
		title: 'Backend',
		skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'GraphQL'],
		bgColor: 'bg-[var(--color-water-100)]',
		textColor: 'text-[var(--color-water-600)]',
	},
	{
		title: 'Tools & Environment',
		skills: ['Linux', 'Git', 'Docker', 'VS Code', 'Figma', 'Terminal'],
		bgColor: 'bg-[var(--color-clay-100)]',
		textColor: 'text-[var(--color-clay-800)]',
	},
];