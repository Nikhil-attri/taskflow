# Run TaskFlow from Terminal

TaskFlow works in the browser when **both** servers are running. Use **two terminals** (or one command below).

## Option A — One command (from `taskflow` folder)

```powershell
cd c:\Users\nikhi\Projects\taskflow
npm install
npm run dev
```

Then open: **http://localhost:5173**

## Option B — Two terminals (recommended)

**Terminal 1 — API**
```powershell
cd c:\Users\nikhi\Projects\taskflow\server
npm run dev
```
Wait for: `MongoDB Connected` and `Server running on port 5000`

**Terminal 2 — Frontend**
```powershell
cd c:\Users\nikhi\Projects\taskflow\client
npm run dev
```
Open the URL Vite prints (usually **http://localhost:5173**)

## Login after seed

- Email: `admin@taskflow.com`
- Password: `password123`

## If you see a blank page or `main.tsx` errors

Port **5173** may be another app (**AI Banking Ecosystem**). Either:

1. Stop that app (close its terminal), then start TaskFlow again, **or**
2. Use the port Vite shows (e.g. **http://localhost:5174**)

## Cursor “background terminal” vs your terminal

Cursor can run `npm run dev` in the background. That’s the same as your terminal — if you close it, the app stops. Use **Option B** above in Cursor’s integrated terminal (**Terminal → New Terminal**).
