# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Portfolio authentication

The portfolio uses the existing cookie-backed authentication API. Sign in at `/auth`; authenticated users can access `/dashboard`, `/portfolio`, and the Skills, Projects, Experience, Certifications, and Contact pages. Account creation, password recovery, and password reset are available at `/signup`, `/forgot-password`, and `/reset-password/:token`.

Set `VITE_API_URL` to the backend origin when it is not available at the configured development fallback.

## Experience page

The existing protected `/experience` route uses the shared portfolio navbar and theme toggle. It fetches MongoDB-backed experience records from `GET /api/experiences`; no experience content is hardcoded in the page. The cards display the role, date range, company, and all description lines as bullets.

The backend exposes:

- `GET /api/experiences` and `GET /api/experiences/:id` for public reads.
- `POST /api/experiences`, `PATCH /api/experiences/:id`, and `DELETE /api/experiences/:id` for admin-only management.

Experience records use `type` (`Internship` or `Work Experience`), `role`, `companyName`, `startDate`, optional `endDate`, `duration`, `domain`, `description`, and optional `logo`, `offerLetter`, and `bonafideCertificate` URL fields. The backend validates records and stores them in the MongoDB `Experience` collection.

Experience records are returned in ascending `displayOrder`. For an existing database, run `npm run order:experiences` in the backend once to assign the requested order to the existing Ocean Academy, Cognifyz Technologies, and CodSoft Technologies internship records. The command updates only those records' `displayOrder` fields, does not insert records, and aborts if any company is missing or ambiguous.

No new environment variables are required. The frontend uses the existing `VITE_API_URL` setting (development fallback: the configured hosted API); the backend requires the existing `MONGO_URI`, `JWT_SECRET`, and `FRONTEND_URL` settings.

Run locally:

```sh
# Backend
cd ../portfolio-backend
npm install
npm run dev

# Frontend, in another terminal
cd ../Portfolio-frontend
npm install
npm run dev
```

Set `VITE_API_URL=http://localhost:5000` in the frontend `.env` when using the local backend. Add experience records to MongoDB through the existing admin-protected API, then sign in and open `/experience`.
