Live URL: https://campuseats-2416264.web.app/

Base: switched to the Week 5 starter on 30 Nov 2026 (my own Week 1–4 code is at tag
react-done).

# CampusEats — IIUM Campus Food Ordering Platform

**Course:** BICS 3301  
**Student Name:** Izzah Binti Mohd Najib  
**Matric Number:** 2416264  
**Firebase Project ID:** `campuseats-2416264`  

CampusEats is a React + Vite and Firebase web application built for the IIUM community. Students can browse approved campus vendors, filter menus by personal spice tolerance, manage a persistent cart, and place orders, while vendors manage their own stalls and menus and admins review vendor applications.

---

## 1. Local Setup & Running the App

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Create `.env.local` (kept out of version control via `.gitignore`) with your Firebase project credentials for `campuseats-2416264` and enable Email/Password (and Google, if used) sign-in in Firebase Authentication.
3. **Run the development server:**
   ```bash
   npm run dev
   ```

---

## 2. Cloud Data & Shop Setup

CampusEats stores application data in Cloud Firestore across `users`, `vendors`, `vendors/{vendorId}/menu`, `orders`, and `userPrefs`. Each vendor document stores `name`, `location`, `openHours`, `approved`, `isOpen`, and `ownerUid`, while menu items live in a `menu` subcollection under each vendor.

* **Shop:** Cake Izzmn (`vendors/2416264-cake-izzmn`)
* **Vendor Account & UID:** `izzmn@gmail.com` (`b5xwCjQmMfdBQU8PHYI2jM8P9J12`)

![Firestore Shop Document](docs/m2/fig-1-1-firestore-shop.jpeg)

![Vendor Dashboard](docs/m2/fig-1-3-vendor-dashboard.jpeg)

---

## 3. Authentication, Roles & Firestore Security Rules

CampusEats uses Firebase Authentication together with role records (`student`, `vendor`, `admin`) in `users/{uid}` and server-side enforcement in `firestore.rules`:

| Collection | Who Can Read | Who Can Write |
| :--- | :--- | :--- |
| `users/{uid}` | Matching user (`isUser(uid)`) or admin | User creates own doc with `role == 'student'`; updates own doc without changing `role`; admin can update/delete |
| `vendors/{vendorId}` | Anyone if `approved == true`; owner or admin if unapproved | Signed-in user creates with `approved == false`; owner updates own stall without changing `approved`/`ownerUid`; admin approves/deletes |
| `vendors/{vendorId}/menu/{itemId}` | Anyone (`true`) | Vendor `ownerUid` or admin (`create`, `update`, `delete`) |
| `orders/{orderId}` | Ordering `studentUid`, `vendorOwnerUid`, or admin | Signed-in student creates with `status == 'Received'`; vendor owner updates `status`; student updates `pickupTime` or deletes while `status == 'Received'` |
| `userPrefs/{uid}` | Matching user (`isUser(uid)`) | Matching user (`isUser(uid)`) |

### Rule Walkthrough (`menu`)
```javascript
match /vendors/{vendorId}/menu/{itemId} {
  allow read: if true;
  allow create, update, delete: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
```
Anyone can read menu items so guests can browse stalls before signing in, while only an admin or the authenticated user whose `uid` matches the parent stall's `ownerUid` can create, edit, or delete menu items.

![Order Document](docs/m2/fig-2-0-order-doc.jpeg)

![Rules Playground Allowed](docs/m2/fig-2-1-playground-allowed.jpeg)

![Rules Playground Denied](docs/m2/fig-2-2-playground-denied.jpeg)

---

## 4. Personal Feature: Spice-Level Preference

Students can filter any vendor's menu by **Max spice level** (`Any`, `None`, `Mild`, `Medium`, `Spicy`).
* **Signed-in users:** Selecting a spice level updates `userPrefs/{uid}` (`maxSpice` and `updatedAt`) in Firestore via real-time subscription and caches locally under `ce-spice-{uid}`, keeping preferences synced across sessions.
* **Guest mode:** Defaults to `Any` without querying Firestore, avoiding permission errors when signed out.
* **Vendor integration:** Vendors select `spiceLevel` (`None`, `Mild`, `Medium`, `Spicy`) when adding items in `MenuManager`, while existing items with numeric or legacy values remain supported.

![Spice Preference Firestore Data](docs/m2/fig-3-1-feature-data.jpeg)

![Spice Preference Rules Playground Denied](docs/m2/fig-3-2-feature-rule.jpeg)