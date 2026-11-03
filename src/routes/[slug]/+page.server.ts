import { error } from '@sveltejs/kit';
import { getEssay, listUnlistedEssays } from '$lib/server/content';

// Unlisted essays live at the site root, e.g. tomhcy.com/🍍. Static routes
// (/now, /essays, ...) always win over this one, so a slug can't shadow them.
export function entries() {
	return listUnlistedEssays().map((e) => ({ slug: e.slug }));
}

export async function load({ params }) {
	const essay = await getEssay(params.slug);
	if (!essay?.unlisted) error(404, 'Not found');
	return { essay };
}
