# NovaConnect

A premium full-stack social media platform scaffolded with a futuristic glassmorphism UI.

## Features

- Modern landing page with GSAP + AOS animations
- Glassmorphism design, soft neon glow, and aurora gradients
- Auth pages for login, signup, and password recovery
- Backend API with Node.js, Express, MongoDB, and JWT authentication
- Socket.io ready for real-time chat, presence, and notifications
- Analytics and gamification-ready models and routes

## Structure

- `frontend/public/` - Static frontend pages, styles, and scripts
- `frontend/public/css/` - Theme and UI styles
- `frontend/public/js/` - Client-side interactions and animations
- `backend/` - API server
- `backend/controllers/` - Route controllers
- `backend/models/` - MongoDB schemas
- `backend/routes/` - Express routes
- `backend/middleware/` - Auth and error handling
- `backend/utils/` - Tokens and response helpers

## Getting started

1. Install backend dependencies:

```bash
cd backend
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Start the API server:

```bash
npm run dev
```

4. Open `frontend/public/index.html` in your browser or serve the `frontend/public` folder.

## Notes

- Auth forms are wired for future API integration.
- Socket.io is configured in `backend/server.js` for real-time messaging.
- The UI is intentionally built to look premium rather than a direct Instagram clone.
