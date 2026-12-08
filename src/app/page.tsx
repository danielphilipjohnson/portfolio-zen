import { SITE_URL } from "@/lib/constants";
import { getPageSEO } from "@/utils/seo";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const seoData = getPageSEO('/');

	if (!seoData || !seoData.title) {
		console.error("Error: SEO data is missing or has no title for path '/'");
		return {
			title: 'Error: Title Not Loaded - Check Config',
			description: 'Error loading description.',
		};
	}

	return {
		title: {
			absolute: seoData.title,
		},
		description: seoData.description,
		keywords: seoData.keywords,
		openGraph: seoData.openGraph ? {
			title: seoData.openGraph.title || seoData.title,
			description: seoData.openGraph.description || seoData.description,
			images: seoData.openGraph.images?.map(img => ({
				url: img.url,
				width: 1200,
				height: 630,
				alt: seoData.openGraph.title || seoData.title,
			})),
			type: seoData.openGraph.type as 'website' | 'profile',
			url: seoData.openGraph.url,
			siteName: 'Daniel Philip Johnson',
			locale: 'en_GB',
		} : undefined,
		twitter: {
			card: 'summary_large_image',
			title: seoData.openGraph?.title || seoData.title,
			description: seoData.openGraph?.description || seoData.description,
			images: seoData.openGraph?.images?.map(img => img.url),
			creator: '@danielp_johnson',
		},
		alternates: {
			canonical: SITE_URL,
		},
	};
}


export { default } from "@/components/pages/HomePage";
