# Optima Clays Ltd — Official Website

> Rwanda's premier kiln-fired clay brick manufacturer, based in Nyamabuye.

[![Frontend](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite-61DAFB?logo=react)](https://vitejs.dev)
[![Backend](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=node.js)](https://expressjs.com)
[![Styled With](https://img.shields.io/badge/Styled%20With-Tailwind%20CSS-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![Deploy Frontend](https://img.shields.io/badge/Deploy%20Frontend-Vercel-000000?logo=vercel)](https://vercel.com)
[![Deploy Backend](https://img.shields.io/badge/Deploy%20Backend-Render-46E3B7?logo=render)](https://render.com)

---

## Overview

**Optima Clays Ltd** is a Rwandan-owned clay brick manufacturing company headquartered in Nyamabuye. This repository contains the full-stack production website — a React + Vite single-page application backed by a Node.js/Express API for contact form handling.

### Live Architecture

```
Browser → Vercel (React SPA)
              ↓  /api/contact
         Render (Express API)
              ↓
         Gmail (Nodemailer)
```

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 18 | UI component library |
| Vite 5 | Build tool and dev server |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion 11 | Animations and transitions |
| Axios | HTTP client for API calls |

### Backend
| Technology | Purpose |
|---|---|
| Node.js ≥ 18 | Runtime |
| Express 4 | HTTP server framework |
| Nodemailer | Email delivery |
| express-validator | Input validation and sanitization |
| Helmet | HTTP security headers |
| express-rate-limit | Abuse protection |
| CORS | Cross-origin resource sharing |

---

## Project Structure

```
optima_clays/
├── frontend/                   # React + Vite app (→ Vercel)
│   ├── public/
│   │   └── logo.jpeg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Gallery.jsx
│   │   │   ├── WhyUs.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── FloatingButtons.jsx
│   │   │   └── ImagePlaceholder.jsx
│   │   ├── data/
│   │   │   ├── products.js
│   │   │   └── gallery.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vercel.json
│   └── package.json
│
├── backend/                    # Express API (→ Render)
│   ├── routes/
│   │   └── contact.js
│   ├── server.js
│   ├── render.yaml
│   └── package.json
│
└── README.md
```

---

## Local Development

### Prerequisites
- Node.js ≥ 18.0.0
- npm ≥ 9.0.0
- A Gmail account with an [App Password](https://myaccount.google.com/apppasswords)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/optima-clays.git
cd optima-clays
```

### 2. Set up the backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-16-char-app-password
EMAIL_TO=eureliemureke@gmail.com
```

Start the backend:

```bash
npm run dev   # uses nodemon for hot reload
```

API is now running at `http://localhost:5000`

### 3. Set up the frontend

```bash
cd ../frontend
npm install
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_URL=http://localhost:5000
```

> **Note:** In development, the Vite proxy (`vite.config.js`) also routes `/api` calls to `localhost:5000` automatically, so `VITE_API_URL` can be left empty for local dev.

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173`

---

## Environment Variables Reference

### Backend (`backend/.env`)

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | Server port (default: `5000`) |
| `FRONTEND_URL` | Yes | Vercel deployment URL for CORS |
| `EMAIL_USER` | Yes | Gmail address used to send emails |
| `EMAIL_PASS` | Yes | Gmail App Password (16 chars, no spaces) |
| `EMAIL_TO` | No | Recipient email (default: `eureliemureke@gmail.com`) |

### Frontend (`frontend/.env`)

| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | Yes (prod) | Full URL of the Render backend |

---

## Deployment

### Backend → Render

1. Push the repository to GitHub
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repository
4. Set the **Root Directory** to `backend`
5. Set **Build Command**: `npm install`
6. Set **Start Command**: `npm start`
7. Set **Runtime**: `Node`
8. Add environment variables:
   - `FRONTEND_URL` → your Vercel URL (e.g. `https://optima-clays.vercel.app`)
   - `EMAIL_USER` → your Gmail address
   - `EMAIL_PASS` → your Gmail App Password
   - `EMAIL_TO` → `eureliemureke@gmail.com`
9. Click **Create Web Service**

> The `render.yaml` in `backend/` pre-configures the service. Render may detect it automatically.

**Note your Render URL** (e.g. `https://optima-clays-api.onrender.com`) — you'll need it for the frontend.

---

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repository
3. Set **Root Directory** to `frontend`
4. Set **Framework Preset**: `Vite`
5. Add environment variable:
   - `VITE_API_URL` → your Render URL (e.g. `https://optima-clays-api.onrender.com`)
6. Click **Deploy**

> The `vercel.json` in `frontend/` handles SPA routing and asset caching automatically.

---

## Gmail App Password Setup

Gmail requires an App Password (not your regular password) for Nodemailer:

1. Go to [myaccount.google.com](https://myaccount.google.com)
2. **Security** → **2-Step Verification** (must be enabled)
3. **Security** → **App Passwords**
4. Select **Mail** and **Other (Custom name)**: type `Optima Clays`
5. Copy the 16-character password → use as `EMAIL_PASS`

---

## Features

- **Sticky navbar** with scroll-aware style transition and active section tracking
- **Hero section** with animated statistics, parallax background, and gradient headline
- **Product catalogue** with filterable grid, detail modals, and WhatsApp enquiry links
- **Gallery** with category filtering and lightbox navigation
- **Why Us section** replacing fake testimonials with real factual differentiators
- **Contact form** with server-side validation, rate limiting, and email delivery
- **Floating WhatsApp button** with pulse animation
- **Fully responsive** — mobile-first design
- **Production-ready** — security headers, rate limiting, input sanitization

---

## Contact

**Optima Clays Ltd**
- Phone: +250 788 640 901
- Email: eureliemureke@gmail.com
- Location: WQ78+8VQ, Nyamabuye, Rwanda
- WhatsApp: [wa.me/250788640901](https://wa.me/250788640901)
- Hours: Mon–Sat, 7:00 AM – 6:00 PM

---

## License

All rights reserved. © 2025 Optima Clays Ltd.
