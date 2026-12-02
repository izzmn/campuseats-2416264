import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import {
  subscribeToUserSpicePref,
  saveUserSpicePref,
} from '../services/userPrefs.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function SignedInMenuList({ items, uid }) {
  const storageKey = `ce-spice-${uid}`
  const [cachedSpice, setCachedSpice] = useLocalStorage(storageKey, 'Any')
  const [maxSpice, setMaxSpice] = useState(cachedSpice)

  useEffect(() => {
    setMaxSpice(cachedSpice)
  }, [uid])

  useEffect(() => {
    if (!uid) return
    const unsubscribe = subscribeToUserSpicePref(
      uid,
      (remoteSpice) => {
        if (remoteSpice) {
          setMaxSpice(remoteSpice)
          setCachedSpice(remoteSpice)
        }
      },
      (err) => {
        console.error('Could not load spice preference:', err.message)
      },
    )
    return unsubscribe
  }, [uid, setCachedSpice])

  function handleSpiceChange(nextSpice) {
    setMaxSpice(nextSpice)
    setCachedSpice(nextSpice)
    if (uid) {
      saveUserSpicePref(uid, nextSpice).catch((err) => {
        console.error('Could not save spice preference:', err.message)
      })
    }
  }

  return (
    <MenuList
      items={items}
      maxSpice={maxSpice}
      onSpiceChange={handleSpiceChange}
      isGuest={false}
    />
  )
}

// The :id part of /vendor/:id arrives through useParams().
function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)
  const { user } = useAuth()
  const [guestSpice, setGuestSpice] = useState('Any')

  useEffect(() => {
    if (!user) {
      setGuestSpice('Any')
    }
  }, [user])

  if (loading) return <Loading />
  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => window.location.reload()}
      />
    )
  }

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

  // Each cart line must know its vendor, so orders can be split per vendor.
const items = menu.map((item) => ({
  ...item,
  vendorId: vendor.id,
  vendorName: vendor.name,
  vendorOwnerUid: vendor.ownerUid,
}))
  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>

      {user ? (
        <SignedInMenuList key={user.uid} items={items} uid={user.uid} />
      ) : (
        <MenuList
          items={items}
          maxSpice={guestSpice}
          onSpiceChange={setGuestSpice}
          isGuest={true}
        />
      )}
    </section>
  )

  
}

export default VendorPage