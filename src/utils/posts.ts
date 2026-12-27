import { getCollection } from "astro:content";

/** All posts, newest first. Same-day posts keep a stable order by id. */
export async function getSortedPosts() {
	return (await getCollection("blog")).sort(
		(a, b) =>
			b.data.pubDate.valueOf() - a.data.pubDate.valueOf() ||
			a.id.localeCompare(b.id),
	);
}
