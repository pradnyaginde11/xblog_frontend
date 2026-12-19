# XBlog Backend

A Node.js + Express + MongoDB/Mongoose blog API that matches the supplied Cypress backend assertions.

## Setup on Windows PowerShell

1. Install Node.js 20+, MongoDB Community Server (or use a MongoDB Atlas connection URI).
2. Place these files in your existing XBlog project's **backend** folder (keep the existing `assessment` folder untouched).
3. From that backend folder run:

```powershell
npm install
Copy-Item .env.example .env
```

4. Open `.env`, ensure MongoDB is running, and set `MONGO_URI` and a strong random `JWT_SECRET`.
5. Start the backend:

```powershell
npm start
```

6. Keep the backend terminal running. In a second terminal, use your original assessment folder:

```powershell
cd D:\Xblog\pradnyaginde111-ME_MERN_XBLOGAPP\assessment
npm install
npx cypress run --spec "cypress/e2e/backend.cy.js"
```

Edit `assessment/cypress.config.js` as your assignment requires: comment out `baseUrl: "http://localhost:3000"`. Check how `cy.backendRequest` is configured in `assessment/cypress/support/commands.js`; the API must point at port 5000. Do not overwrite the provided test files.

## Main API
- POST `/api/auth/register`, `/api/auth/login`, `/api/auth/google-login`
- GET `/api/users/me`, `/api/users/:id`, `/api/users/me/posts`
- PUT `/api/users/me`
- GET and POST `/api/posts`
- GET, PUT, POST (legacy update), DELETE `/api/posts/:id`
- POST `/api/posts/:id/like`
- GET and POST `/api/posts/:id/comments`
- DELETE `/api/comments/:id`
- GET `/api/posts?search=word&tag=tag1`
- GET `/api/posts/admin/all` (admin only)
- POST `/api/upload` (multipart image, requires Cloudinary env values and JWT)

Authentication: `Authorization: Bearer <token>`.

## Google authentication security
The example assignment uses only `{name,email,avatar,role}` for Google login, but **that is not secure**: anyone could impersonate another email or claim `admin`. This implementation requires `{ "idToken": "Firebase client ID token" }`, verifies it with Firebase Admin, and ignores any client-input role. Set `GOOGLE_APPLICATION_CREDENTIALS` to the service account JSON path, configured in your shell or `.env`, for this feature.

## Important
- Roles cannot be self-assigned in registration or Google login. To make an admin, a trusted database administrator must change a user's role to `admin` directly.
- The image fields store URLs. The optional Cloudinary endpoint uploads actual files and returns a URL to use as `image` or `avatar`.
- No credentials or service-account JSON should be committed.
- This is an educational backend, not a complete production deployment. The `postCount`, `likes`, and comments fields follow the provided examples. An app that also needs user-facing moderation, rate limits, advanced validation, and concurrency hardening requires further work.
- The original tests assert PUT for updating a post although one documentation example says POST. Both are supported.
