import { error, redirect } from '@sveltejs/kit';
import { getEssay, listEssays, listUnlistedEssays } from '$lib/server/content';

export function entries() {
	// Unlisted essays get an entry too, so an old /essays/<slug> link still
	// lands somewhere: the load below turns it into a redirect to /<slug>.
	return [...listEssays(), ...listUnlistedEssays()].map((e) => ({ slug: e.slug }));
}

export async function load({ params }) {
	const essay = await getEssay(params.slug);
	if (!essay) error(404, 'No such essay');
	// Location must be ASCII; slugs can be emoji.
	if (essay.unlisted) redirect(308, encodeURI(essay.url));
	return { essay };
}
