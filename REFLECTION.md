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