import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function SignedInMenuList({ items, uid }) {
  const storageKey = `ce-spice-${uid}`
  const [maxSpice, setMaxSpice] = useLocalStorage(storageKey, 'Any')

  return (
    <MenuList
      items={items}
      maxSpice={maxSpice}
      onSpiceChange={setMaxSpice}
      isGuest={false}
    />
  )
}

// The :id part of /vendor/:id arrives through useParams().
function VendorPage() {
  const { id } = useParams()
  const { vendors, loading, error, reload } = useVendors()
  const { user } = useAuth()
  const [guestSpice, setGuestSpice] = useState('Any')

  useEffect(() => {
    if (!user) {
      setGuestSpice('Any')
    }
  }, [user])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  const vendor = vendors.find((v) => v.id === id)
  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">
          There is no vendor called “{id}”. <Link to="/">Back to vendors</Link>
        </p>
      </section>
    )
  }

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>

      {user ? (
        <SignedInMenuList key={user.uid} items={vendor.menu} uid={user.uid} />
      ) : (
        <MenuList
          items={vendor.menu}
          maxSpice={guestSpice}
          onSpiceChange={setGuestSpice}
          isGuest={true}
        />
      )}
    </section>
  )
}

export default VendorPage