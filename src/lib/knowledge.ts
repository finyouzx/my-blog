import { getCollection, type CollectionEntry } from 'astro:content';

export type KnowledgeGroup = {
	category: string;
	docs: CollectionEntry<'knowledge'>[];
};

/** Published knowledge docs, grouped by category for the sidebar and index. */
export async function getKnowledgeGroups(): Promise<KnowledgeGroup[]> {
	const docs = (await getCollection('knowledge'))
		.filter((doc) => !doc.data.draft)
		.sort(
			(a, b) =>
				a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'zh-CN'),
		);

	const categories = [...new Set(docs.map((doc) => doc.data.category))];
	return categories.map((category) => ({
		category,
		docs: docs.filter((doc) => doc.data.category === category),
	}));
}
