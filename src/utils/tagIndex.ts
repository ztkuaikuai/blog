export function buildTagIndex<T extends { frontmatter: { tags: string[] } }>(posts: T[]) {
	const groups = new Map<string, T[]>()
	for (const post of posts) {
		for (const tag of new Set(post.frontmatter.tags)) {
			const group = groups.get(tag)
			if (group) group.push(post)
			else groups.set(tag, [post])
		}
	}
	return [...groups].sort(([, a], [, b]) => b.length - a.length)
}

export function matchesTag(tag: string, query: string) {
	return tag.toLowerCase().includes(query.trim().toLowerCase())
}
