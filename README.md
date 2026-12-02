# Tennis-Xpress

Tennis-Xpress is a monorepo for a multi-vendor tennis-equipment marketplace initially serving Cameroon. It contains a React frontend and an Express API written in TypeScript.

## Requirements

- Node.js `24.22.2`
- npm `11.19.1`

Check your installed versions:

```bash
node --version
npm --version
```

## Environment configuration

- `backend/.env.example` documents the backend's local environment variables. Create an ignored `backend/.env` for local development.
- `frontend/.env.example` documents the frontend's public configuration. Create an ignored `frontend/.env.local` for local overrides.
- Frontend variables prefixed with `VITE_` are included in browser code. Never put passwords, tokens, database credentials, payment keys, or privileged Cloudinary credentials in frontend environment files.

## Run locally

Run the backend and frontend in separate terminals from the repository root.

Backend:

```bash
npm run dev
```
