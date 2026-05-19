# StartupIQ - AI-Powered Business Planning Platform

StartupIQ is a modern, full-stack platform designed to help entrepreneurs find the best business to start using AI, estimate startup costs with Machine Learning, and compare various business models.

## Tech Stack
- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, Shadcn UI, Recharts, Framer Motion
- **Backend**: Django, Django REST Framework (DRF), SimpleJWT
- **Database**: PostgreSQL (configured via `dj-database-url`), SQLite (fallback)
- **Machine Learning**: Scikit-learn, Pandas, NumPy, Joblib

## Deployment Instructions

### 1. Database (PostgreSQL)
We recommend using an online PostgreSQL provider like **Supabase**, **Render**, or **Neon**.
Copy your connection string: `postgres://user:password@host:port/dbname`

### 2. Backend (Django on Render/Railway)
1. Push the repository to GitHub.
2. In Render, create a new **Web Service** and connect the repository.
3. Set the Root Directory to `backend/`.
4. Build Command:
   ```bash
   pip install -r requirements.txt && cd server && python manage.py migrate
   ```
5. Start Command:
   ```bash
   cd server && gunicorn startupiq.wsgi:application
   ```
6. Environment Variables:
   - `DATABASE_URL` = (Your Postgres connection string)
   - `SECRET_KEY` = (A random Django secret key)
   - `DEBUG` = False

### 3. Frontend (Next.js on Vercel)
1. In Vercel, import the repository.
2. Set the Root Directory to `frontend/`.
3. Framework Preset: Next.js.
4. Environment Variables:
   - `NEXT_PUBLIC_API_URL` = (Your deployed Render backend URL, e.g., `https://startupiq-api.onrender.com/api/`)
5. Click **Deploy**.

## Running Locally

**Backend:**
```bash
cd backend
source venv/bin/activate
cd server
python manage.py runserver
```

**Frontend:**
```bash
cd frontend
npm run dev
```
