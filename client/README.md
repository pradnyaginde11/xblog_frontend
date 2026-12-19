# XBlog React Client

This React/Vite app uses port **3000** via `npm start`, and calls the provided XBlog backend on port **5000**.

## Setup (PowerShell)
1. Extract this download into your existing XBlog repository as **client** (the `package.json` should be inside `client`). Do not overwrite the `assessment` folder.
2. Make sure the backend has been moved/renamed to **server** and is running on port 5000 with working MongoDB Atlas connectivity.
3. From the `client` folder:

```powershell
npm install
Copy-Item .env.example .env
npm start
```

4. Open `http://localhost:3000`. The default API URL is `http://localhost:5000/api`.
5. In `assessment/cypress.config.js` restore/uncomment `baseUrl: "http://localhost:3000"` for frontend tests. From `assessment` run:

```powershell
npm install
npx cypress run --spec "cypress/e2e/frontend.cy.js"
```

If your assessment spec is named something else, use its actual filename. For final integration use `npx cypress run --spec "cypress/e2e/spec.cy.js"`.

## Routes
`/` Home, `/signup`, `/login`, `/profile`, `/dashboard`, `/create`, `/edit/:id`, `/posts/:id`, `/admin`.

## Google login
The Google button requires Firebase project settings in `client/.env` (VITE_FIREBASE_*). Configure Google sign-in in the Firebase console and an authorized domain for localhost; the backend also requires Firebase Admin credentials. It uses a verified Firebase ID token rather than trusting a claimed email.

## Image uploads
Paste an image URL directly into the post form, or enable Cloudinary on the backend and upload files there. The upload endpoint requires server Cloudinary configuration.

## Security
Do not put MongoDB credentials, JWT secrets, Cloudinary API secrets, or Firebase Admin credentials in client environment variables: Vite's VITE_ variables are included in the browser bundle. Never commit private secrets or client/server `.env` files. If an assessment requires environment files, replace secrets with dummy values or obtain a secure submission procedure.

## Test notes
The provided test uses `cy.session` and may need the navbar Login link to remain available even while logged in. This frontend deliberately keeps Signup/Login links visible along with Logout when authenticated. The provided `cy.visit('/')` and form input selectors are implemented literally.

This app is built to satisfy the shared frontend Cypress assertions, but screenshots and the full integration assessment were not supplied, so exact visual conformity and all extra tests cannot be guaranteed without running them.
