const SPICE_RANK = {
  None: 0,
  Mild: 1,
  Medium: 2,
  Spicy: 3,
}

export function isItemWithinMaxSpice(itemSpice, maxSpice) {
  if (!maxSpice || maxSpice === 'Any') return true
  const itemRank = SPICE_RANK[itemSpice] ?? 1
  const maxRank = SPICE_RANK[maxSpice] ?? 3
  return itemRank <= maxRank
}

function SpiceFilterBar({ maxSpice, onChange, isGuest }) {
  return (
    <div className="spice-filter" style={{ marginBottom: '1rem' }}>
      <label htmlFor="max-spice-select">
        <strong>Max spice level:</strong>{' '}
      </label>
      <select
        id="max-spice-select"
        value={maxSpice}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="Any">Any</option>
        <option value="None">None</option>
        <option value="Mild">Mild</option>
        <option value="Medium">Medium</option>
        <option value="Spicy">Spicy</option>
      </select>
      <span className="muted" style={{ marginLeft: '0.75rem' }}>
        {isGuest
          ? 'Guest mode: defaults to "Any" (not saved)'
          : `Saved preference: ${maxSpice}`}
      </span>
    </div>
  )
}

export default SpiceFilterBar