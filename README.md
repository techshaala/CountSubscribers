# Tech-Shaala

- `frontend/` - HTML, CSS, JavaScript (deploy to Vercel)
- `backend/` - Node.js + Express API (deploy to Render)

## Run locally
Terminal 1:

    cd backend
    npm install
    npm start

Terminal 2:

    cd frontend
    npx serve .

Open the URL that `serve` prints.

## 1. Push to GitHub
Create an empty repo on GitHub, then from this folder:

    git init
    git add .
    git commit -m "Tech-Shaala starter"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/tech-shaala.git
    git push -u origin main

## 2. Deploy backend on Render
New > Web Service > pick the repo.

| Setting        | Value         |
|----------------|---------------|
| Root Directory | `backend`     |
| Runtime        | Node          |
| Build Command  | `npm install` |
| Start Command  | `npm start`   |
| Instance Type  | Free          |

Copy the URL, e.g. `https://tech-shaala-xyz.onrender.com`.

## 3. Connect the frontend
Put that URL (no trailing slash) in `frontend/config.js`, then:

    git add .
    git commit -m "Add backend URL"
    git push

## 4. Deploy frontend on Vercel
Add New > Project > import the repo.

- Root Directory: `frontend`
- Framework Preset: Other
- Leave build settings empty, then Deploy.

## 5. Restrict access (recommended)
On Render > Environment, add `FRONTEND_URL` = your Vercel URL
(e.g. `https://tech-shaala.vercel.app`). Vercel preview URLs will then be blocked.

## Note
Render's free service sleeps when idle, so the first request can take up to about a minute.
The subscriber count is held in memory, so it resets on restart or redeploy. Use a database to keep it.
