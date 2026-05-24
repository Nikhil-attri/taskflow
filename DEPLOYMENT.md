# Deploy TaskFlow (Free Tier)

Deploy **frontend → Vercel** and **backend → Render**. MongoDB stays on **Atlas** (you already use this).

---

## Before you start

1. Push `taskflow` to **GitHub** (public or private).
2. In [MongoDB Atlas](https://cloud.mongodb.com):
   - **Network Access** → Add IP Address → **Allow Access from Anywhere** (`0.0.0.0/0`)
   - Copy your connection string (same as in `server/.env`).

---

## Step 1 — Deploy backend (Render)

1. Go to [render.com](https://render.com) → Sign up / Log in (GitHub).
2. **New +** → **Web Service**.
3. Connect your GitHub repo.
4. Settings:

| Field | Value |
|-------|--------|
| **Name** | `taskflow-api` (or any name) |
| **Root Directory** | `server` |
| **Runtime** | Node |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | Free |

5. **Environment Variables** (add all):

| Key | Value |
|-----|--------|
| `MONGO_URI` | Your Atlas connection string |
| `JWT_SECRET` | Long random string (not `supersecretkey`) |
| `PORT` | `5000` |
| `CLIENT_URL` | Leave empty for now — add after Vercel deploy |

6. Click **Create Web Service**.
7. Wait until status is **Live**. Copy your URL, e.g.:
   ```
   https://taskflow-api.onrender.com
   ```
8. Test in browser: `https://taskflow-api.onrender.com` → should show `TaskFlow API Running`.

> **Note:** Free Render services sleep after ~15 min idle. First request may take 30–60 seconds to wake up.

---

## Step 2 — Deploy frontend (Vercel)

1. Go to [vercel.com](https://vercel.com) → Sign up / Log in (GitHub).
2. **Add New…** → **Project** → Import your repo.
3. Settings:

| Field | Value |
|-------|--------|
| **Framework Preset** | Vite |
| **Root Directory** | `client` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

4. **Environment Variables**:

| Key | Value |
|-----|--------|
| `VITE_API_URL` | `https://taskflow-api.onrender.com/api` |

   Replace with **your** Render URL + `/api`.

5. Click **Deploy**.
6. Copy your live URL, e.g.:
   ```
   https://taskflow.vercel.app
   ```

---

## Step 3 — Connect frontend ↔ backend (CORS)

1. Back in **Render** → your web service → **Environment**.
2. Add / update:

| Key | Value |
|-----|--------|
| `CLIENT_URL` | `https://taskflow.vercel.app` |

   Use your **exact** Vercel URL (no trailing slash).

3. **Save Changes** → Render will redeploy automatically.

---

## Step 4 — Seed production data (optional)

On your PC (with `server/.env` pointing to the same Atlas DB):

```bash
cd server
npm run seed
```

Or register a new admin on the live site.

**Demo login after seed:**

- Email: `admin@taskflow.com`
- Password: `password123`

---

## Step 5 — Submit internship form

Use:

- **GitHub repo link**
- **Live frontend URL** (Vercel)
- **API URL** (Render) — optional

Form: https://forms.gle/ELUcDCyvvDj3DTrb9

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Blank page after login on Vercel | Check `VITE_API_URL` ends with `/api` |
| CORS error in browser console | Set `CLIENT_URL` on Render to exact Vercel URL |
| `Network Error` / API timeout | Render free tier waking up — wait 60s and retry |
| MongoDB connection failed | Atlas → Network Access → allow `0.0.0.0/0` |
| 404 on `/dashboard` refresh | `client/vercel.json` rewrites (already included) |

---

## Alternative: Railway / Netlify

- **Backend:** [Railway](https://railway.app) — same env vars, root `server`, start `npm start`.
- **Frontend:** [Netlify](https://netlify.com) — base directory `client`, build `npm run build`, publish `dist`, add redirect `/* /index.html 200`.

---

## Security checklist (production)

- [ ] Change `JWT_SECRET` to a strong random value on Render
- [ ] Do not commit `server/.env` to GitHub
- [ ] Rotate MongoDB password if it was ever committed
- [ ] Use demo seed password only for demos; change for real use
