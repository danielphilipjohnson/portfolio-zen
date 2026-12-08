import type {
	Person,
	Organization,
	WebSite,
	WebPage,
	BreadcrumbList,
	ImageObject,
	SearchAction,
	EntryPoint,
	ListItem,
	BlogPosting,
	Blog,
	SoftwareApplication,
	CollectionPage,
	ProfilePage,
} from 'schema-dts';

import { OG_IMAGE, SITE_URL } from '@/lib/constants';

type SchemaOrgObject = Person | Organization | WebSite | WebPage | BreadcrumbList | ImageObject | SearchAction | EntryPoint | ListItem | BlogPosting | Blog | SoftwareApplication | CollectionPage | ProfilePage;

export interface SchemaOrgGraphItem {
	"@type": string;
	"@id"?: string;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	[key: string]: any;
}

export interface BlogPostDetail {
	slug: string;
	title: string;
	publishDate: string; // In yyyy-MM-dd
	imageUrl?: string;
	excerpt?: string;
	content?: string; // Optional full content
}

export interface BlogPostSummary {
	slug: string;
	title: string;
	publishDate: string;
	imageUrl?: string;
	excerpt?: string;
}

export const PERSON_SCHEMA_ID = `${SITE_URL}/#/schema/person/danielphilipjohnson`;
export const ORGANIZATION_SCHEMA_ID = `${SITE_URL}/#/schema/organization/danielphilipjohnson`;
export const WEBSITE_SCHEMA_ID = `${SITE_URL}/#website`;


export function getBaseSiteJsonLd(): { "@context": "https://schema.org"; "@graph": SchemaOrgObject[] } {
	const organizationSchema: Organization = {
		"@type": "Organization",
		"name": "Daniel Philip Johnson",
		"@id": ORGANIZATION_SCHEMA_ID,
		"url": SITE_URL,
		"sameAs": [
			"https://www.instagram.com/danielphilipjohnson/",
			"https://www.linkedin.com/in/daniel-philip-johnson/",
			"https://twitter.com/danielp_johnson",
			"https://dev.to/danielphilipjohnson",
			"https://github.com/danielphilipjohnson",
			"https://www.polywork.com/danielpjohnson",
		],
		"logo": {
			"@type": "ImageObject",
			"@id": `${SITE_URL}/images/logo.png`,
			"url": `${SITE_URL}/images/logo.png`,
			"contentUrl": `${SITE_URL}/images/logo.png`,
			"caption": "Daniel Philip Johnson Logo",
			"inLanguage": "en-GB"
		},
		"image": {
			"@type": "ImageObject",
			"url": `${SITE_URL}/images/logo.png`
		}
	};

	const localImageUrl = `${SITE_URL}/images/about/me.jpg`;




	const personSchema: Person = {
		"@type": "Person",
		"@id": PERSON_SCHEMA_ID,
		"name": "Daniel Philip Johnson",
		"url": SITE_URL,
		"image": {
			"@type": "ImageObject",
			"inLanguage": "en-GB",
			"url": localImageUrl,
			"contentUrl": localImageUrl,
			"caption": "Daniel Philip Johnson"
		},
		"description": "Daniel Philip Johnson is a Senior Frontend Engineer & Frontend Architect who builds calm, maintainable frontend systems using React, Next.js, and TypeScript — focusing on performance, architecture, and high-trust fintech products.",
		"sameAs": [
			SITE_URL,
			"https://twitter.com/danielp_johnson",
			"https://www.linkedin.com/in/daniel-philip-johnson/",
			"https://github.com/danielphilipjohnson"
		],
		"jobTitle": "Senior Frontend Engineer & Frontend Architect",
		"worksFor": {
			"@type": "Organization",
			"@id": ORGANIZATION_SCHEMA_ID
		}
	};

	const websiteSchema: WebSite = {
		"@type": "WebSite",
		"@id": WEBSITE_SCHEMA_ID,
		"url": SITE_URL,
		"name": "Daniel Philip Johnson — Senior Frontend Engineer & Frontend Architect",
		"description": "Portfolio and engineering writing of Daniel Philip Johnson, a Senior Frontend Engineer & Frontend Architect specialising in frontend architecture, performance, and fintech.",
		"publisher": {
			"@type": "Organization",
			"@id": ORGANIZATION_SCHEMA_ID
		},
		"inLanguage": "en-GB"
	};

	return {
		"@context": "https://schema.org",
		"@graph": [
			organizationSchema,
			personSchema,
			websiteSchema,
		],
	};
}

export function getAboutPageJsonLd(): { "@context": "https://schema.org"; "@graph": SchemaOrgObject[] } {
	const baseJsonLd = getBaseSiteJsonLd();

	const aboutPageSchema: WebPage = {
		"@type": "WebPage",
		"@id": `${SITE_URL}/about/#webpage`,
		"url": `${SITE_URL}/about`,
		"name": "About | Daniel Philip Johnson",
		"description": "Learn more about Daniel Philip Johnson, a Senior Frontend Engineer & Frontend Architect at Loan.co.uk focused on React, Next.js, frontend architecture, and high-trust fintech products.",
		"isPartOf": {
			"@type": "WebSite",
			"@id": WEBSITE_SCHEMA_ID
		},
		"about": {
			"@type": "Person",
			"@id": PERSON_SCHEMA_ID
		},
		"inLanguage": "en-GB"
	};

	const profilePageSchema: ProfilePage = {
		"@type": "ProfilePage",
		"@id": `${SITE_URL}/about/#profilepage`,
		"url": `${SITE_URL}/about`,
		"name": "Daniel Philip Johnson — Senior Frontend Engineer & Frontend Architect",
		"description": "Professional profile of Daniel Philip Johnson: Senior Frontend Engineer & Frontend Architect at Loan.co.uk, based in Truro, Cornwall, UK.",
		"mainEntity": {
			"@type": "Person",
			"@id": PERSON_SCHEMA_ID
		},
		"isPartOf": {
			"@type": "WebSite",
			"@id": WEBSITE_SCHEMA_ID
		},
		"inLanguage": "en-GB"
	};

	const aboutBreadcrumb: BreadcrumbList = {
		"@type": "BreadcrumbList",
		"itemListElement": [
			{ "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
			{ "@type": "ListItem", "position": 2, "name": "About", "item": `${SITE_URL}/about` }
		]
	};

	const graph: SchemaOrgObject[] = [
		...baseJsonLd["@graph"],
		aboutPageSchema,
		profilePageSchema,
		aboutBreadcrumb
	];

	return {
		...baseJsonLd,
		"@graph": graph
	};
}


export function getHomePageJsonLd(): { "@context": "https://schema.org"; "@graph": SchemaOrgObject[] } {
	const baseJsonLd = getBaseSiteJsonLd();

	const homePageSchema: WebPage = {
		"@type": "WebPage",
		"@id": `${SITE_URL}/#homepage`,
		"url": SITE_URL,
		"name": "Daniel Philip Johnson | Senior Frontend Engineer & Frontend Architect",
		"description": "Portfolio of Daniel Philip Johnson, a Senior Frontend Engineer & Frontend Architect at Loan.co.uk specialising in React, Next.js, frontend architecture, and high-trust fintech products.",
		"isPartOf": { 
			"@type": "WebSite",
			"@id": WEBSITE_SCHEMA_ID
		},
		"about": { 
			"@type": "Person",
			"@id": PERSON_SCHEMA_ID
		},
		"inLanguage": "en-GB",
		"primaryImageOfPage": {
			"@type": "ImageObject",
			"url": OG_IMAGE.HOME
		}
	};

	const homeBreadcrumb: BreadcrumbList = {
		"@type": "BreadcrumbList",
		"itemListElement": [{
			"@type": "ListItem",
			"position": 1,
			"name": "Home",
			"item": SITE_URL 
		}]
	};

	const graph = [...baseJsonLd["@graph"], homePageSchema, homeBreadcrumb];

	return {
		...baseJsonLd,
		"@graph": graph
	};
}

export function getMcpPageJsonLd(): { "@context": "https://schema.org"; "@graph": SchemaOrgObject[] } {
	const baseJsonLd = getBaseSiteJsonLd();

	const mcpPageSchema: WebPage = {
		"@type": "WebPage",
		"@id": `${SITE_URL}/mcp/#webpage`,
		"url": `${SITE_URL}/mcp`,
		"name": "MCP Deep Dive | Daniel Johnson",
		"description": "A practical deep dive into Model Context Protocol (MCP): architecture, security model, integrations, and real-world usage.",
		"isPartOf": {
			"@type": "WebSite",
			"@id": WEBSITE_SCHEMA_ID
		},
		"inLanguage": "en-GB",
		"primaryImageOfPage": {
			"@type": "ImageObject",
			"url": OG_IMAGE.HOME
		}
	};

	const mcpArticleSchema: BlogPosting = {
		"@type": "BlogPosting",
		"@id": `${SITE_URL}/mcp/#article`,
		"mainEntityOfPage": `${SITE_URL}/mcp`,
		"headline": "MCP Deep Dive",
		"name": "MCP Deep Dive",
		"url": `${SITE_URL}/mcp`,
		"description": "A practical deep dive into Model Context Protocol (MCP): architecture, threat model, use cases, and expert concepts.",
		"author": { "@type": "Person", "@id": PERSON_SCHEMA_ID },
		"publisher": { "@type": "Organization", "@id": ORGANIZATION_SCHEMA_ID },
		"image": {
			"@type": "ImageObject",
			"url": OG_IMAGE.HOME
		},
		"inLanguage": "en-GB"
	};

	const mcpBreadcrumb: BreadcrumbList = {
		"@type": "BreadcrumbList",
		"itemListElement": [
			{ "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
			{ "@type": "ListItem", "position": 2, "name": "MCP", "item": `${SITE_URL}/mcp` }
		]
	};

	return {
		...baseJsonLd,
		"@graph": [...baseJsonLd["@graph"], mcpPageSchema, mcpArticleSchema, mcpBreadcrumb]
	};
}

export function getBlogListingPageJsonLd(posts: BlogPostSummary[]): { "@context": "https://schema.org"; "@graph": SchemaOrgObject[] } {
	const baseJsonLd = getBaseSiteJsonLd();

	const blogListingPageSchema: WebPage = {
		"@type": "WebPage",
		"@id": `${SITE_URL}/blog/#webpage`,
		"url": `${SITE_URL}/blog`,
		"name": "Blog | Daniel Philip Johnson",
		"description": "Latest articles on web development, Next.js, React by Daniel Philip Johnson.",
		"isPartOf": { "@type": "WebSite", "@id": WEBSITE_SCHEMA_ID },
		"inLanguage": "en-GB",
		"publisher": { "@type": "Organization", "@id": ORGANIZATION_SCHEMA_ID }
	};

	const blogPostSummaries: BlogPosting[] = posts.map((post): BlogPosting => ({ 
		"@type": "BlogPosting",
		"@id": `${SITE_URL}/blog/${post.slug}#article`,
		"mainEntityOfPage": `${SITE_URL}/blog/${post.slug}`,
		"headline": post.title,
		"name": post.title,
		"url": `${SITE_URL}/blog/${post.slug}`,
		"datePublished": post.publishDate,
		"author": { "@type": "Person", "@id": PERSON_SCHEMA_ID },
		"publisher": { "@type": "Organization", "@id": ORGANIZATION_SCHEMA_ID },
		...(post.imageUrl && {
			"image": {
				"@type": "ImageObject",
				"url": post.imageUrl.startsWith('http') ? post.imageUrl : `${SITE_URL}${post.imageUrl}`
			} as ImageObject
		}),
		...(post.excerpt && { "description": post.excerpt }),
	}));

	const blogSchema: Blog = {
		"@type": "Blog",
		"@id": `${SITE_URL}/blog/#blog-main`,
		"mainEntityOfPage": { "@type": "WebPage", "@id": `${SITE_URL}/blog/#webpage` }, 
		"name": "Daniel Philip Johnson's Blog",
		"description": "A collection of articles and insights on modern web development.",
		"publisher": { "@type": "Organization", "@id": ORGANIZATION_SCHEMA_ID },
		"blogPost": blogPostSummaries,
		"url": `${SITE_URL}/blog`,
		"inLanguage": "en-GB",
	};

	const blogBreadcrumb: BreadcrumbList = {
		"@type": "BreadcrumbList",
		"itemListElement": [
			{ "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
			{ "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE_URL}/blog` }
		]
	};

	const graph = [...baseJsonLd["@graph"], blogListingPageSchema, blogSchema, blogBreadcrumb];

	return {
		...baseJsonLd,
		"@graph": graph as SchemaOrgObject[]
	};
}

export function getSingleBlogPostJsonLd(post: BlogPostDetail): { "@context": "https://schema.org"; "@graph": SchemaOrgObject[] } {
	const baseJsonLd = getBaseSiteJsonLd();
	const blogUrl = `${SITE_URL}/blog/${post.slug}`;

	const blogPageSchema: WebPage = {
		"@type": "WebPage",
		"@id": `${blogUrl}#webpage`,
		"url": blogUrl,
		"name": post.title,
		"description": post.excerpt || '',
		"isPartOf": { "@type": "WebSite", "@id": WEBSITE_SCHEMA_ID },
		"inLanguage": "en-GB",
		"publisher": { "@type": "Organization", "@id": ORGANIZATION_SCHEMA_ID },
		"about": { "@type": "Person", "@id": PERSON_SCHEMA_ID }
	};

	const blogPostSchema: BlogPosting = {
		"@type": "BlogPosting",
		"@id": `${blogUrl}#article`,
		"mainEntityOfPage": { "@type": "WebPage", "@id": `${blogUrl}#webpage` },
		"url": blogUrl,
		"headline": post.title,
		"name": post.title,
		"datePublished": post.publishDate,
		"author": { "@type": "Person", "@id": PERSON_SCHEMA_ID },
		"publisher": { "@type": "Organization", "@id": ORGANIZATION_SCHEMA_ID },
		...(post.imageUrl && {
			"image": {
				"@type": "ImageObject",
				"url": post.imageUrl.startsWith('http') ? post.imageUrl : `${SITE_URL}${post.imageUrl}`
			} as ImageObject
		}),
		...(post.excerpt && { "description": post.excerpt }),
		...(post.content && { "articleBody": post.content })
	};

	const breadcrumbSchema: BreadcrumbList = {
		"@type": "BreadcrumbList",
		"itemListElement": [
			{ "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
			{ "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE_URL}/blog` },
			{ "@type": "ListItem", "position": 3, "name": post.title, "item": blogUrl }
		]
	};

	const graph: SchemaOrgObject[] = [
		...baseJsonLd["@graph"],
		blogPageSchema,
		blogPostSchema,
		breadcrumbSchema
	];

	return {
		...baseJsonLd,
		"@graph": graph
	};
}
// ! here
export interface FrontendArchitecturePost {
	slug: string;
	title: string;
	publishDate?: string;
	excerpt?: string;
}

export function getFrontendArchitectureJsonLd(posts: FrontendArchitecturePost[]): { "@context": "https://schema.org"; "@graph": SchemaOrgObject[] } {
	const baseJsonLd = getBaseSiteJsonLd();
	const pageUrl = `${SITE_URL}/engineering/frontend-architecture`;

	const pageSchema: WebPage = {
		"@type": "WebPage",
		"@id": `${pageUrl}#webpage`,
		"url": pageUrl,
		"name": "Frontend Architecture | Daniel Johnson",
		"description": "Patterns, principles, and systems thinking for building frontend applications that scale across teams, devices, and years.",
		"isPartOf": { "@type": "WebSite", "@id": WEBSITE_SCHEMA_ID },
		"inLanguage": "en-GB",
		"about": { "@type": "Person", "@id": PERSON_SCHEMA_ID },
	};

	const breadcrumbSchema: BreadcrumbList = {
		"@type": "BreadcrumbList",
		"itemListElement": [
			{ "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
			{ "@type": "ListItem", "position": 2, "name": "Engineering", "item": `${SITE_URL}/engineering` },
			{ "@type": "ListItem", "position": 3, "name": "Frontend Architecture", "item": pageUrl },
		],
	};

	const relatedArticleSchemas: BlogPosting[] = posts.map((post) => ({
		"@type": "BlogPosting",
		"@id": `${SITE_URL}/blog/${post.slug}#article`,
		"mainEntityOfPage": `${SITE_URL}/blog/${post.slug}`,
		"headline": post.title,
		"name": post.title,
		"url": `${SITE_URL}/blog/${post.slug}`,
		"author": { "@type": "Person", "@id": PERSON_SCHEMA_ID },
		"publisher": { "@type": "Organization", "@id": ORGANIZATION_SCHEMA_ID },
		...(post.publishDate && { "datePublished": post.publishDate }),
		...(post.excerpt && { "description": post.excerpt }),
	}));

	const collectionSchema: CollectionPage = {
		"@type": "CollectionPage",
		"@id": `${pageUrl}#collection`,
		"mainEntityOfPage": { "@type": "WebPage", "@id": `${pageUrl}#webpage` },
		"name": "Frontend Architecture",
		"description": "A collection of articles on frontend architecture patterns, design systems, component design, and platform thinking.",
		"hasPart": relatedArticleSchemas,
		"publisher": { "@type": "Organization", "@id": ORGANIZATION_SCHEMA_ID },
		"creator": { "@type": "Person", "@id": PERSON_SCHEMA_ID },
		"inLanguage": "en-GB",
	};

	const graph: SchemaOrgObject[] = [
		...baseJsonLd["@graph"],
		pageSchema,
		breadcrumbSchema,
		collectionSchema,
	];

	return {
		...baseJsonLd,
		"@graph": graph,
	};
}

export function getContactPageJsonLd(): { "@context": "https://schema.org"; "@graph": SchemaOrgObject[] } {
	const baseJsonLd = getBaseSiteJsonLd();

	const contactPageSchema: WebPage = {
		"@type": "WebPage",
		"@id": `${SITE_URL}/contact/#webpage`,
		"url": `${SITE_URL}/contact`,
		"name": "Contact | Daniel Philip Johnson",
		"description": "Get in touch with Daniel Philip Johnson for collaboration, freelance inquiries, or general questions.",
		"isPartOf": {
			"@type": "WebSite",
			"@id": WEBSITE_SCHEMA_ID
		},
		"about": {
			"@type": "Person",
			"@id": PERSON_SCHEMA_ID
		},
		"inLanguage": "en-GB"
	};

	const contactBreadcrumb: BreadcrumbList = {
		"@type": "BreadcrumbList",
		"itemListElement": [
			{ "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
			{ "@type": "ListItem", "position": 2, "name": "Contact", "item": `${SITE_URL}/contact` }
		]
	};

	const graph: SchemaOrgObject[] = [
		...baseJsonLd["@graph"],
		contactPageSchema,
		contactBreadcrumb
	];

	return {
		...baseJsonLd,
		"@graph": graph
	};
}


export interface ProjectSummary {
	slug: string;
	title: string;
	imageUrl?: string;
	excerpt?: string;
	applicationCategory?: string;
}


export function getProjectsListingPageJsonLd(projects: ProjectSummary[]): { "@context": "https://schema.org"; "@graph": SchemaOrgGraphItem[] } {
  const baseJsonLd = getBaseSiteJsonLd();

  const projectsListingPageSchema: WebPage = {
    "@type": "WebPage",
		"@id": `${SITE_URL}/projects/#webpage`,
		"url": `${SITE_URL}/projects`,
		"name": "Projects | Daniel Philip Johnson",
		"description": "Explore a collection of projects by Daniel Philip Johnson, showcasing skills in web development, Next.js, React, and more.",
		"isPartOf": { "@type": "WebSite", "@id": WEBSITE_SCHEMA_ID },
		"inLanguage": "en-GB",
		"publisher": { "@type": "Organization", "@id": ORGANIZATION_SCHEMA_ID }
	};

	const projectSummariesSchema: SoftwareApplication[] = projects.map((project): SoftwareApplication => ({
		"@type": "SoftwareApplication",
		"@id": `${SITE_URL}/projects/${project.slug}#project`,
		"name": project.title,
		"url": `${SITE_URL}/projects/${project.slug}`,
		"description": project.excerpt,
		...(project.imageUrl && {
			"image": {
				"@type": "ImageObject",
				"url": project.imageUrl.startsWith('http') ? project.imageUrl : `${SITE_URL}${project.imageUrl}`
			} as ImageObject
		}),
		"author": { "@type": "Person", "@id": PERSON_SCHEMA_ID },
		...(project.applicationCategory && { "applicationCategory": project.applicationCategory }),
		"operatingSystem": "Web-based"
	}));

	const collectionPageSchema: CollectionPage = {
		"@type": "CollectionPage",
		"@id": `${SITE_URL}/projects/#collection`,
		"mainEntityOfPage": { "@type": "WebPage", "@id": `${SITE_URL}/projects/#webpage` },
		"name": "My Projects Collection",
		"description": "A curated list of software development projects.",
		// hasPart expects CreativeWork[], SoftwareApplication is a CreativeWork
		"hasPart": projectSummariesSchema,
		"publisher": { "@type": "Organization", "@id": ORGANIZATION_SCHEMA_ID },
		"creator": { "@type": "Person", "@id": PERSON_SCHEMA_ID }
	};

	const projectsBreadcrumb: BreadcrumbList = {
		"@type": "BreadcrumbList",
		"itemListElement": [
			{ "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
			{ "@type": "ListItem", "position": 2, "name": "Projects", "item": `${SITE_URL}/projects` }
		]
	};

	const graph: SchemaOrgGraphItem[] = [
		...(baseJsonLd["@graph"] as SchemaOrgGraphItem[]),
		projectsListingPageSchema,
		collectionPageSchema,
		projectsBreadcrumb,
	];

	return {
		...baseJsonLd,
		"@graph": graph
	};
}
