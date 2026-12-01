import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToUserSpicePref(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'userPrefs', uid),
    (snap) => {
      const data = snap.exists() ? snap.data() : null
      onData(data?.maxSpice ?? null)
    },
    onError,
  )
}

export function saveUserSpicePref(uid, maxSpice) {
  return setDoc(
    doc(db, 'userPrefs', uid),
    {
      maxSpice,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  )
}