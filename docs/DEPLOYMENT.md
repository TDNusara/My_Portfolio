# Production Deployment Guide

This guide explains how to deploy the **NSR Portfolio & Admin Management Platform** across cloud providers (Vercel, Render/Railway, Supabase/Neon, and Cloudinary).

---

## 1. Architecture Overview

```text
Frontend (React + Tailwind)     →   Vercel / Netlify
Backend (Express + TypeScript)  →   Render / Railway / AWS
Database (PostgreSQL)           →   Neon / Supabase / Railway Postgres
Media Storage                   →   Cloudinary
```

---

## 2. Step 1: Provision Cloud PostgreSQL Database

You can use any managed PostgreSQL provider (e.g., [Neon.tech](https://neon.tech) or [Supabase](https://supabase.com)).

1. Create a new PostgreSQL database (e.g. `nsr_portfolio`).
2. Copy your connection URI string. It will look like:
   ```text
   postgresql://user:password@ep-cool-fog-12345.us-east-2.aws.neon.tech/nsr_portfolio?sslmode=require
   ```

---

## 3. Step 2: Setup Media Storage (Cloudinary - Optional)

1. Create a free account at [Cloudinary](https://cloudinary.com).
2. From the Dashboard, copy:
   - `Cloud Name`
   - `API Key`
   - `API Secret`
3. If left unset, the backend will automatically store uploaded images on local disk (`/uploads`).

---

## 4. Step 3: Deploy Backend API (Render / Railway)

### Option A: Deploy on Render

1. Create a new **Web Service** on [Render](https://render.com).
2. Connect your GitHub repository and set:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run prisma:generate && npm run build`
   - **Start Command**: `npm run prisma:deploy && npm run prisma:seed && npm start`
3. Configure the following Environment Variables in Render:
   | Key | Value |
   | :--- | :--- |
   | `NODE_ENV` | `production` |
   | `PORT` | `5000` |
   | `DATABASE_URL` | *Your PostgreSQL Connection String* |
   | `JWT_SECRET` | *Strong random string (min 32 chars)* |
   | `JWT_EXPIRES_IN` | `7d` |
   | `CLIENT_URL` | *Your frontend production URL (e.g. `https://nusara.dev`)* |
   | `ADMIN_USERNAME` | `admin` |
   | `ADMIN_EMAIL` | `admin@nusara.dev` |
   | `ADMIN_DEFAULT_PASSWORD`| *Your strong initial admin password* |
   | `CLOUDINARY_CLOUD_NAME` | *Your Cloudinary cloud name* |
   | `CLOUDINARY_API_KEY` | *Your Cloudinary API key* |
   | `CLOUDINARY_API_SECRET` | *Your Cloudinary API secret* |

4. Trigger deployment. The backend URL will be assigned (e.g. `https://nsr-portfolio-api.onrender.com`).

---

## 5. Step 4: Deploy Frontend (Vercel)

1. Import the repository into [Vercel](https://vercel.com).
2. Set:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add the following Environment Variable in Vercel:
   | Key | Value |
   | :--- | :--- |
   | `VITE_API_URL` | `https://nsr-portfolio-api.onrender.com/api/v1` |
4. Deploy. Vercel will build and assign your domain (e.g., `https://nusara.dev`).
5. Update the backend's `CLIENT_URL` environment variable with this new production domain to allow CORS.

---

## 6. Step 5: Verify Production Endpoints

1. Navigate to `https://your-frontend-domain.com`. Verify that projects, skills, education, and achievements render.
2. Navigate to `https://your-frontend-domain.com/admin/login`.
3. Sign in using your seeded admin credentials.
4. Try adding a test project and verify it appears immediately on the public `/` homepage.
