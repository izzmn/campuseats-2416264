# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): Gemini AI collaborator
- What I asked for: asked for commands regarding terminal
- What I kept, changed or rejected, and why: changed all the components file
- One thing the AI got wrong and how I fixed it: none


## Week 2
- Tool(s): Gemini AI collaborator
- What I asked for: Guidance on structuring vendor data, passing props, rendering lists with .map(), managing cart state, and adding the spice-level feature.
- What I kept, changed or rejected, and why: Kept the component structure and state logic; customized the vendor dishes, prices, and spice levels.
- One thing the AI got wrong and how I fixed it: The AI accidentally included markdown text inside a code file, which I fixed by clearing it and leaving only valid React code.


## Week 3
-  Tool(s): Gemini AI collaborator
- What I asked for: help to create a counter component using useState so that user can add and remove things from food cart
- What I kept, changed or rejected, and why: i kept the useState hook structure and event handler functions. but at the same time i changed the default styling classes. AI suggest a complex global state reducer that was too hard to understand and i dont think that was necessary
- One thing the AI got wrong and how I fixed it: AI used count=count+1 instead of setCount(count+1)


## Week 4
-  Tool(s): Gemini AI collaborator
- What I asked for: i asked for help on the add on feature for spice level badge and filter, spice setting with useLocalStorage to apply on every vendor page
- What I kept, changed or rejected, and why:  i kept the core implementation of the useLocalStorage hook and spice level filter logic on VendorPAge.jsx. i changed the file extention src/context/cart-context.js to .jsx to match Vite and React router module expectations. i rejected plain javascript extensions for files containing jsx markup because vite treats .js files as plain javascript and throws parse errors when encountering jsx syntax
- One thing the AI got wrong and how I fixed it: AI provided cart-context.jsx with full provider logic and jsx tags, and also suggests code structure that caused import/export mismatch so i fixed it by stripping cart-context.jsx down to a clean context creation (createContext(null)).

## Week 5 — Firebase Auth & Spice-Level Filter (`ce-spice-<uid>`)

* **Tools used:** Gemini, VS Code, zsh terminal, Firebase Auth (`campuseats-2416264`), Vite + React Router.

* **What I asked:** Helped locate and restore `vendors.json` (`./week3-codealong/public/api/vendors.json` -> `public/api/vendors.json`), set up `.env.local`, untrack `node_modules` cleanly in Git, complete TODOs in `AuthProvider.jsx` and `LoginPage.jsx`, build `RegisterPage.jsx`, and set up the route tree in `src/App.jsx` alongside the per-user spice-level filter (`ce-spice-<uid>`) rule.

* **What I kept or changed:** Kept the restored shop data in `public/api/vendors.json`, kept `week5-codealong` separate for Part A practice, implemented `login` and `logout` returning Promises in `AuthProvider.jsx`, added the 3-character name check in `RegisterPage.jsx`, and wired per-user `localStorage` persistence under `ce-spice-<uid>` for signed-in users while defaulting guests to `"Any"` without saving.

* **One thing the AI got wrong:** Initially suggested looking for `vendors.json` under `week4-codealong` and included `<CartProvider>` in `App.jsx` even though the Week 5 starter didn't have a `CartProvider` context file.

## Week 6
- Tool(s): Gemini AI collaborator

- What I asked for: i asked for step-by-step help moving CampusEats to Cloud Firestore—loading live vendors and menus, placing, updating, and cancelling orders, and saving my user spice level preference to Firestore (userPrefs/{uid}).

- What I kept, changed or rejected, and why: i kept the Firestore services (vendors.js, orders.js, userPrefs.js) and live listener hooks, while keeping my existing Route B setup and spice filter feature. i rejected pasting whole multi-file blocks into index.css so i wouldn't overwrite the existing styling, and only added the needed .status-steps and .order-actions CSS rules.

- One thing the AI got wrong and how I fixed it: AI mixed code from different files together (causing JSX to end up in index.css and orders.js) and missed importing updateDoc and deleteDoc in orders.js. i fixed it by separating the code into their own clean files, restoring index.css with git, and adding the missing Firestore imports in orders.js.

## Week 7
- Tools used: Gemini
- What I asked: How to structure firestore.rules for users, vendors, menu, orders, and my personal userPrefs/{uid} spice-level preference collection, and how to test allowed and denied requests in the Firebase Rules Playground. 
How to troubleshoot checkout errors (undefined vendorId and Missing or insufficient permissions on vendorOwnerUid) when placing a test order for my shop (2416264-cake-izzmn).
How to organize the Milestone 2 report in README.md with all seven docs/m2/*.jpeg screenshots and draft the Week 7 answers in REFLECTION.md

- What I kept or changed: Kept the match /userPrefs/{uid} security rule, the VendorPage.jsx fix attaching vendorId and vendorOwnerUid to cart items, and the MenuManager.jsx spice-level selector (None, Mild, Medium, Spicy).
Changed my users/{uid} document directly in the Firebase Console (role set to vendor, matching ownerUid on vendors/2416264-cake-izzmn) to capture the live vendor dashboard screenshot (fig-1-3-vendor-dashboard.jpeg)

- One thing the AI got wrong: When providing the combined README.md Markdown template, the AI did not escape the inner triple-backtick code blocks, which caused the chat interface to split the code block early so copying it only pasted the first 19 lines. I caught this in VS Code Markdown Preview and had to paste the remaining sections wrapped in a four-backtick fence.

## Week 8
- Tools used: Gemini
- What I asked: Help verifying React DevTools Profiler optimization results and `vite build` lazy-loaded chunks; refactoring `CheckoutForm.jsx` to use `validateCheckout` from `src/validation.js',  verifying Firebase Hosting deployment, Authorized domains, and the Figure 4.2 Hosting console screenshot; and drafting the Week 8 reflection.

- What I kept or changed: kept the `validateCheckout` refactor, the Vitest unit tests, and the pure spice-level badge/filter helpers in `src/features.js` with edge-case tests

- One thing the AI got wrong: - When troubleshooting `Counter.test.jsx`, the AI initially missed that the file wasn't saving/had a stray syntax error and later had to be redirected when I pasted the Firebase Build instead of hosting