import MenuItemCard, { getItemSpiceLevel } from './MenuItemCard.jsx'
import SpiceFilterBar, { isItemWithinMaxSpice } from './SpiceFilterBar.jsx'
import { useCart } from '../hooks/useCart.js'
import { filterItemsByMaxSpice } from '../features.js'

// MenuList gets addToCart from context instead of an onAdd prop.
function MenuList({ items, maxSpice = 'Any', onSpiceChange, isGuest = true }) {
  const { addToCart } = useCart()

  if (!items || items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>
  }

  const filteredItems = items.filter((item) =>
    isItemWithinMaxSpice(getItemSpiceLevel(item), maxSpice)
  )

  return (
    <div>
      {onSpiceChange && (
        <SpiceFilterBar
          maxSpice={maxSpice}
          onChange={onSpiceChange}
          isGuest={isGuest}
        />
      )}

      {filteredItems.length === 0 ? (
        <p className="muted">No menu items match max spice "{maxSpice}".</p>
      ) : (
        <div className="grid">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
          ))}
        </div>
      )}
    </div>
  )
}

export default MenuList