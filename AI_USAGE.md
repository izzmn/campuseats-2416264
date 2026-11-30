
## Week 5 — Firebase Auth & Spice-Level Filter (`ce-spice-<uid>`)

* **Tools used:** Gemini, VS Code, zsh terminal, Firebase Auth (`campuseats-2416264`), Vite + React Router.
* **What I asked:** Helped locate and restore `vendors.json` (`./week3-codealong/public/api/vendors.json` -> `public/api/vendors.json`), set up `.env.local`, untrack `node_modules` cleanly in Git, complete TODOs in `AuthProvider.jsx` and `LoginPage.jsx`, build `RegisterPage.jsx`, and set up the route tree in `src/App.jsx` alongside the per-user spice-level filter (`ce-spice-<uid>`) rule.
* **What I kept or changed:** Kept the restored shop data in `public/api/vendors.json`, kept `week5-codealong` separate for Part A practice, implemented `login` and `logout` returning Promises in `AuthProvider.jsx`, added the 3-character name check in `RegisterPage.jsx`, and wired per-user `localStorage` persistence under `ce-spice-<uid>` for signed-in users while defaulting guests to `"Any"` without saving.
* **One thing the AI got wrong:** Initially suggested looking for `vendors.json` under `week4-codealong` and included `<CartProvider>` in `App.jsx` even though the Week 5 starter didn't have a `CartProvider` context file.
