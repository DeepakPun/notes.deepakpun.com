import { defineCollection, z } from 'astro:content';

const note = defineCollection({
	loader: async () => {
		// const apiUrl = import.meta.env.DEV
		// ? 'http://localhost:3000/api/public/notes'
		// : 'https://admin.deepakpun.com';
		const apiUrl = 'https://admin.deepakpun.com';

		const res = await fetch(`${apiUrl}/api/public/notes`);

		if (!res.ok) {
			throw new Error(`Failed to fetch notes from CMS: ${res.status}`);
		}

		const docs = await res.json();
		const entries = [];

		for (const doc of docs) {
			entries.push({
				id: `en/${doc.slug}`,
				slug: doc.slug,
				lang: 'en',
				title: doc.translations.en.title,
				description: doc.translations.en.description,
				body: doc.translations.en.content,
				pubDate: new Date(doc.pubDate),
				updatedDate: new Date(doc.updatedDate),
				heroImage: doc.heroImage || '/blog.jpg',
				featured: Boolean(doc.featured),
				isPublished: Boolean(doc.isPublished),
				tags: doc.tags || [],
				hasNepali: Boolean(doc.translations?.ne?.title),
			});

			if (doc.translations?.ne?.title) {
				entries.push({
					id: `ne/${doc.slug}`,
					slug: doc.slug,
					lang: 'ne',
					title: doc.translations.ne.title,
					description: doc.translations.ne.description || doc.translations.en.description,
					body: doc.translations.ne.content || '',
					pubDate: new Date(doc.pubDate),
					updatedDate: new Date(doc.updatedDate),
					heroImage: doc.heroImage || '/blog.jpg',
					featured: Boolean(doc.featured),
					isPublished: Boolean(doc.isPublished),
					tags: doc.tags || [],
					hasNepali: true,
				});
			}
		}

		return entries;
	},
	schema: z.object({
		slug: z.string(),
		lang: z.enum(['en', 'ne']),
		title: z.string(),
		description: z.string(),
		body: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date(),
		heroImage: z.string().default('/blog.jpg'),
		featured: z.boolean().default(false),
		isPublished: z.boolean().default(true),
		tags: z.array(z.string()).default([]),
		hasNepali: z.boolean().default(false),
	}),
});

export const collections = { note };
