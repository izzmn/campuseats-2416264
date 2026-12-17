import { memo } from 'react'
// …the component stays the same…

export function getItemSpiceLevel(item) {
  if (item.spiceLevel) return item.spiceLevel
  const text = `${item.name ?? ''} ${item.category ?? ''} ${item.description ?? ''}`.toLowerCase()
  if (text.includes('extra spicy') || text.includes('pedas berapi') || text.includes('ghost')) return 'Spicy'
  if (text.includes('spicy') || text.includes('chili') || text.includes('chilli') || text.includes('sambal') || text.includes('tom yum')) return 'Medium'
  if (text.includes('cake') || text.includes('cheesecake') || text.includes('tartlet') || text.includes('macchiato') || text.includes('dessert')) return 'None'
  return 'Mild'
}

// MenuItemCard gets one item through props and reports clicks upward through onAdd.
function MenuItemCard({ item, onAdd }) {
  const spiceLevel = getItemSpiceLevel(item)
  const isAvailable = item.available ?? true

  return (
    <article className="card menu-card">
      {item.photoUrl ? (
        <img className="photo" src={item.photoUrl} alt={item.name} />
      ) : (
        <div className="thumb" aria-hidden="true">
          {item.name?.[0]?.toUpperCase() || item.name.charAt(0)}
        </div>
      )}
      <p className="tag">{item.category}</p>
      <p className="badge" aria-label={`Spice level: ${spiceLevel}`}>
        Spice: {spiceLevel}
      </p>
      <h3>{item.name}</h3>
      {item.description && <p className="muted">{item.description}</p>}
      <p className="price">RM {Number(item.price).toFixed(2)}</p>
      <button className="btn" disabled={!isAvailable} onClick={() => onAdd(item)}>
        {isAvailable ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default memo(MenuItemCard)