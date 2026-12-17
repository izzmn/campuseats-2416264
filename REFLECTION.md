## Week 1 reflection
1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
//UI imperatively: everything has to be manually code, have to create all element and update them one by one
//declaratively: React can adapt to current state changes, its more efficient to update the DOM

2. Why must a component name start with a capital letter? 
//easier to see, in jsx, react uses capitalization rule to tell the difference between custom components and html tags

3. What does a fragment <>...</> do, and why not just use a <div>?
//<>...</> is a fragment that allows grouping multiple jsx elements together
//not using <div> because <div> is a wrapping element that create extra html element in dom, this can break css layouts

4. Name one benefit of splitting the UI into small components. 
//bug are easier to manage, can reuse it many times, easier to work on collaborations with other people

## Week 6 reflection
1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.
//As i click the Place order, CheckoutForm will run handleSubmit that will validate the input and calls handlePlaceORder into CartPage.jsx. after that handlePlaceOrder will wait for placeOrders(user, cart and details) in orders.js inside src/services which then will group the cart items by vendorIs and uses wirteBatch(db) to make a new document for every vendor in top level orders collection with the status: "Received" and serverTimestamp(). 
Once batch.commit() finishes, CartPage will run cleanCart() from CartProvider and call navigate('/orders'). as OrdersPage is in use, it will call useMyOrder hoook that subscribe to subscribeToMyOrders(user.uid) using firestore onSnapshot lister filtered by where('studentUid', '==', uid). 
I never call setOrders because onSnapshot automatically pushes the new order snapsjot from firestore into callback and update state when documents match the added, deleted and updated query.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?
//orders is top level collection because student and vendor need to query orders through app without knowing every parent document path and a single checkout can split items across multiple vendor at the same time.
each order copiesvendorName and each line item name and price as a snapshot at the moment of purchase so past receipts can stay accurate even if vendor decide to rename dish, change price. storing them in order document can also avoid extra firestore reads when rendering OrdersPage

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.
// number 4 is my personal feature which is (per user spice level filter) that stores data at the firestore path userPrefs/{uid} with the filed maxSpice ("Mild", "Medium") and updatedAt (for timestamp). loacated in src/services/userPrefs.js
return onSnapshot(doc(db, 'userPrefs', uid), (snap) => { ... })

## Week 7 reflection
1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else
//line 1- match /vendors/{vendorId}/menu/{itemId}{
 line 2- allow read: if true;
line 3- allow create, update, delete: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
//line 1- target every document inside vendor's menu subcollection
line 2- allow anyone to browse CampusEats, can read menu item even not log in
line 3- only admin can create, update and delete isAdmin() or signedIn() which request.auth.uid == ownerUid, vendorOwner(vendorId). if ownerUid is not the same then firestore will denied/block

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?
//users- only user with matching isUser(uid) or admin can read profile. user can create their own profile if role=student, only admin can delete user information
vendor- anyone can read approved stalls, while stall owner and admin can read unapproved stalls, owner can update their own stall with changing approved/ownerUid, only admin can approve or delete stalls
menu- anyone if true can read menu items, while parent stall's ownerUid or admin can create, update or delete items
orders- only student that placed the order studentUid,vendor who owns the stall vendorOwnerUid, admin can read order, or signed in student can create an order with status==received, only vendor owner can update order status, student can update pickupTime or delete the order while status==received

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?
//hiding button in React only control what is rendered on the user interface but doesnt change the backend side. React runs wholely on client side, student can open browser DevTool, inspect page and call the firestore rest api directly with their own firebase auth token to send an updateDoc request to change the menu price. what what stops the unathorized edits are actually the server side firestore security rules 
match /vendors/{vendorId}/menu/{itemId}
google server will evaluate 
vendorOwner(vendorId) == request.auth.uid || isAdmin() every request before modifying data

## Week 8 reflection
1. List your tests (at least 3). For each: what it checks, and what bug it would catch.
i, `src/__tests__/validation.test.js` (`validateCheckout`)**: Checks that a complete, valid order (`name`, `mahallah`, `pickupTime: '12:30'`) returns an empty errors object, that blank fields return errors for all three keys (`name`, `mahallah`, `pickupTime`), and that an out-of-hours pickup time (`'23:15'`) triggers an error matching `/between/`. It would catch broken form validation logic, missing required-field checks, or wrong opening-hours comparisons allowing late-night orders through.
ii, **`src/__tests__/ProtectedRoute.test.jsx`**: Checks that protected routes properly handle authenticated vs. unauthenticated access (redirecting guests away from protected pages while allowing signed-in users through). It would catch a broken auth guard that accidentally leaks private pages like `/orders` or `/dashboard` to signed-out users, or blocks logged-in users from accessing them.
iii, **`src/__tests__/MenuItemCard.test.jsx`**: Checks that the card displays the item name and price formatted to two decimal places (`RM 7.50`), calls `onAdd` with the item when **Add to cart** is clicked, and disables the button when `available` is `false` (**Sold out**). It would catch formatting bugs (e.g. `RM 7.5`), broken click handlers that fail to add items to the cart, or allowing users to order out-of-stock items.
vi, **`src/__tests__/features.test.js` (Spice-level badge & filter)**: Checks that `getSpiceBadgeLabel` and `filterItemsByMaxSpice` correctly label items and filter menus up to the selected maximum spice level, and safely handle edge cases like `null`, `undefined`, or unrecognized spice strings (defaulting them to `'none'`). It would catch crashes on menu items missing a `spiceLevel` field or incorrect filtering that shows spicier items than the user selected.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.
i, Built the production bundle with `npm run build` (`vite build`), confirming lazy-loaded route chunks (`DashboardPage`, `AdminPage`, `SeedPage`) were split into separate JS files in `dist/`.
ii, Added `"deploy": "npm run build && firebase deploy"` to `package.json` and ran `npm run deploy` to upload both the Hosting app and `firestore.rules`.
iii, Checked Firebase Console -> **Authentication ->  Settings ->  Authorized domains** to confirm `campuseats-2416264.web.app` was listed for Google Sign-In.
v, Verified the SPA rewrite by opening `https://campuseats-2416264.web.app/orders` directly in a new tab and refreshing.
* Live URL: `https://campuseats-2416264.web.app`
* One problem I hit and its fix: Before deploying and running tests, my `vite build` failed with a syntax error in `src/context/CartProvider.jsx` (a missing closing `}, [setCart])` on the `clearCart` `useCallback` before `useMemo`), and `CheckoutForm.jsx` still called the old deleted `validate(values)` function instead of `validateCheckout(values)`. In Vitest, `@testing-library/user-event` was also missing, causing `Counter.test.jsx` to fail to resolve the import. I fixed the missing callback closure in `CartProvider.jsx`, updated `CheckoutForm.jsx` to call `validateCheckout(values)`, and installed `@testing-library/user-event` as a dev dependency so both `npm run build` and `npm run test:run` passed cleanly before deploying.

3. One decision from wwek 5-8 you would make differently now and why
I will extract pure business logic (like `validateCheckout` and the spice-level helpers in `src/features.js`) into standalone JavaScript files from the very beginning instead of writing them directly inside React components like `CheckoutForm.jsx` and `MenuList.jsx`. Doing that upfront would have made the code much easier to read, reuse, and unit test with Vitest without needing to refactor components later—and I would also run `npm run build` and the React DevTools Profiler right after implementing context providers (`CartProvider`) so performance and syntax issues are caught immediately rather than piling up in Week 8.

