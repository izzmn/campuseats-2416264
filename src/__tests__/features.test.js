import { describe, it, expect } from 'vitest'
import {
  normalizeSpiceLevel,
  getSpiceBadgeLabel,
  filterItemsByMaxSpice,
} from '../features.js'

describe('spice-level feature (B4)', () => {
  it('returns expected spice badge labels and filters items up to max spice level', () => {
    const items = [
      { id: 'item-1', name: 'Butter Croissant', spiceLevel: 'none' },
      { id: 'item-2', name: 'Spicy Yangnyeom Cake', spiceLevel: 'spicy' },
      { id: 'item-3', name: 'Extra Hot Chili Slice', spiceLevel: 'extra-spicy' },
    ]

    expect(getSpiceBadgeLabel('mild')).toBe('Mild Spice')
    expect(getSpiceBadgeLabel('spicy')).toBe('Spicy')
    expect(filterItemsByMaxSpice(items, 'spicy').map((item) => item.id)).toEqual([
      'item-1',
      'item-2',
    ])
  })

  it('handles missing, null, or unrecognized spice levels as edge cases', () => {
    expect(normalizeSpiceLevel(null)).toBe('none')
    expect(normalizeSpiceLevel(undefined)).toBe('none')
    expect(normalizeSpiceLevel('extreme-fire')).toBe('none')
    expect(getSpiceBadgeLabel('unknown')).toBe('No Spice')
    expect(filterItemsByMaxSpice(null, 'spicy')).toEqual([])
    expect(filterItemsByMaxSpice([], 'mild')).toEqual([])
  })
})