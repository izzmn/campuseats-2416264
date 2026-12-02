import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase.js'

const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }))

export function subscribeToVendors(onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', true))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
  return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError)
}

export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', false))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}

export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snap) => onData(list(snap)),
    onError,
  )
}

export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  })
}

export async function approveVendor(vendor) {
  const batch = writeBatch(db)
  batch.update(doc(db, 'vendors', vendor.id), { approved: true })
  batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })
  await batch.commit()
}

export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(doc(db, 'vendors', vendorId), { isOpen })

export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, 'vendors', vendorId, 'menu'))
  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
  })
}

export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { available })

export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))

export async function seedDemoData(vendors) {
  const batch = writeBatch(db)
  for (const vendor of vendors) {
    batch.set(doc(db, 'vendors', vendor.id), {
      name: vendor.name,
      location: vendor.location,
      openHours: vendor.openHours,
      isOpen: vendor.isOpen,
      approved: true,
      ownerUid: null,
    })
    for (const item of vendor.menu) {
      batch.set(doc(db, 'vendors', vendor.id, 'menu', item.id), {
        name: item.name,
        description: item.description ?? '',
        price: item.price,
        category: item.category ?? 'General',
        popular: Boolean(item.popular),
        available: item.available ?? true,
        photoUrl: item.photoUrl ?? null,
        ...(item.spiceLevel ? { spiceLevel: item.spiceLevel } : {}),
      })
    }
  }
  await batch.commit()
}