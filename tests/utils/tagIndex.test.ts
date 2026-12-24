import { describe, expect, it } from 'vitest'
import { buildTagIndex, matchesTag } from '@/utils/tagIndex'

describe('tag index', () => {
	it('ranks tags by unique post count and retains newest-first input order', () => {
		const newest = { frontmatter: { tags: ['JS', 'Vue', 'JS'] } }
		const older = { frontmatter: { tags: ['Vue', '网络'] } }
		expect(buildTagIndex([newest, older])).toEqual([
			['Vue', [newest, older]],
			['JS', [newest]],
			['网络', [older]]
		])
	})
	it('handles an empty archive', () => expect(buildTagIndex([])).toEqual([]))
	it.each([
		['Event Loop', ' LOOP ', true],
		['筷筷月报', '月', true],
		['Vue', ' ', true],
		['Vue', 'JS', false]
	])('matches %s against "%s"', (tag, query, expected) => {
		expect(matchesTag(tag, query)).toBe(expected)
	})
})
