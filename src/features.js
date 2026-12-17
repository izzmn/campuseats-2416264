const SPICE_LEVELS = ['none', 'mild', 'medium', 'spicy', 'extra-spicy']

export function normalizeSpiceLevel(level) {
  if (!level || typeof level !== 'string') return 'none'
  const cleaned = level.trim().toLowerCase()
  return SPICE_LEVELS.includes(cleaned) ? cleaned : 'none'
}

export function getSpiceBadgeLabel(level) {
  const normalized = normalizeSpiceLevel(level)
  const labels = {
    none: 'No Spice',
    mild: 'Mild Spice',
    medium: 'Medium Spice',
    spicy: 'Spicy',
    'extra-spicy': 'Extra Spicy',
  }
  return labels[normalized]
}

export function filterItemsByMaxSpice(items, maxSpiceLevel) {
  if (!Array.isArray(items)) return []
  if (!maxSpiceLevel || maxSpiceLevel === 'all') return items

  const maxIndex = SPICE_LEVELS.indexOf(normalizeSpiceLevel(maxSpiceLevel))
  if (maxIndex === -1) return items

  return items.filter((item) => {
    const itemIndex = SPICE_LEVELS.indexOf(normalizeSpiceLevel(item?.spiceLevel))
    return itemIndex <= maxIndex
  })
}