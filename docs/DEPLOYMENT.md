# Production Deployment Guide

This guide explains how to deploy the **NSR Portfolio & Admin Management Platform** with **Vercel** (Frontend), **Render** (Backend), **Neon** (PostgreSQL Database), and optional **Cloudinary** media storage.

---

## 1. Architecture Overview

```text
Frontend (React + Vite)         →   Vercel        (rootDir: frontend)
Backend (Express + Prisma)      →   Render        (rootDir: backend)
Database (PostgreSQL)           →   Neon.tech
Media Storage (Optional)        →   Cloudinary
```

---

## 2. Step 1: Provision Cloud PostgreSQL Database (Neon)

1. Open your project in [Neon](https://neon.tech) and click **Connect**.
2. Copy the **Connection string** (not the AI prompt tab). It looks like:
   ```text
   postgresql://neondb_owner:password@ep-xxxx.aws.neon.tech/neondb?sslmode=require
   ```

---

## 3. Step 2: Setup Media Storage (Cloudinary - Optional, Recommended)

Render's free filesystem resets on redeploys/restarts. To keep uploaded project images, avatars, CVs, and certificate files permanent:

1. Create a free account at [Cloudinary](https://cloudinary.com).
2. Copy `Cloud Name`, `API Key`, and `API Secret` from the Dashboard.
3. *(Note: Certificates linked from Google Drive, SoloLearn `/pdf` or `/png`, or external URLs work without Cloudinary.)*

---

## 4. Step 3: Deploy Backend API on Render

You can either deploy using the root [render.yaml](../render.yaml) Blueprint (**New → Blueprint**), or create a Web Service manually:

1. In [Render](https://render.com), click **New → Web Service** and connect `TDNusara/My_Portfolio`.
2. Configure:
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install --include=dev && npm run build:render`
   - **Start Command:** `npm run start:render`
   - **Health Check Path:** `/api/health`
3. Add these **Environment Variables** in Render:
   | Key | Value |
   | :--- | :--- |
   | `NODE_ENV` | `production` |
   | `PORT` | `5000` |
   | `DATABASE_URL` | *Your Neon PostgreSQL Pooled Connection String (`-pooler`)* |
   | `DATABASE_URL_UNPOOLED` | *Your Neon PostgreSQL Direct Connection String (without `-pooler`)* |
   | `JWT_SECRET` | *Strong random string (min 32 chars)* |
   | `JWT_EXPIRES_IN` | `7d` |
   | `CLIENT_URL` | *Your Vercel frontend URL once deployed (e.g. `https://your-site.vercel.app`)* |
   | `ADMIN_USERNAME` | `admin` |
   | `ADMIN_EMAIL` | `admin@nusara.dev` |
   | `ADMIN_DEFAULT_PASSWORD` | *Your strong initial admin password* |
   | `CLOUDINARY_CLOUD_NAME` | *Optional — Cloudinary cloud name* |
   | `CLOUDINARY_API_KEY` | *Optional — Cloudinary API key* |
   | `CLOUDINARY_API_SECRET` | *Optional — Cloudinary API secret* |
   | `NOTIFY_EMAIL` | `nusarabiz@gmail.com` *(recipient for contact form alerts)* |
   | `RESEND_API_KEY` | *Free Resend API key (uses HTTPS port 443, works on Render Free)* |
4. Trigger deploy and copy your Render URL (e.g. `https://nsr-portfolio-api.onrender.com`).
5. **One-time initial database seed:** Once the service is live (so `start:render` has pushed the Prisma schema to Neon), open Render **Shell** and run `npm run prisma:seed` **once** (or migrate your local PostgreSQL data into Neon). Do **not** run `prisma:seed` on every restart, as it resets seeded sections.

---

## 5. Step 4: Deploy Frontend on Vercel

1. In [Vercel](https://vercel.com), click **Add New → Project** and import `TDNusara/My_Portfolio`.
2. Configure:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   *(SPA routing is already configured in [vercel.json](../frontend/vercel.json).)*
3. Add this **Environment Variable** in Vercel:
   | Key | Value |
   | :--- | :--- |
   | `VITE_API_URL` | `https://nsr-portfolio-api.onrender.com/api/v1` |
4. Deploy and copy your Vercel URL (e.g. `https://nsr-portfolio.vercel.app`).

---

## 6. Step 5: Connect CORS & Verify

1. In Render, set `CLIENT_URL` to your exact Vercel domain (e.g. `https://nsr-portfolio.vercel.app`) and save/redeploy.
2. Check backend health at `https://your-render-url.onrender.com/api/health`.
3. Open your Vercel URL, confirm sections and certificates load, and test `/admin/login`.
