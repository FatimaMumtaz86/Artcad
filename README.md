# ARTCAD — Next.js + React + FastAPI

Full-stack website for Artcad Design & Build.

```
artcad-project/
├── frontend/     ← Next.js 14 + React + Tailwind CSS  → Deploy: Vercel (free)
└── backend/      ← FastAPI + Python                    → Deploy: Railway (free)
```

---

## 🚀 Local Development

### 1. Backend (FastAPI)
```bash
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy and configure env
cp .env.example .env            # Edit with your SMTP settings

# Run
uvicorn main:app --reload --port 8000
# API docs: http://localhost:8000/docs
```

### 2. Frontend (Next.js)
```bash
cd frontend

# Install dependencies
npm install

# Copy env
cp .env.local.example .env.local    # Edit if needed

# Run dev server
npm run dev
# Open: http://localhost:3000
```

---

## 🎬 Adding Your Hero Video

1. Place your `.mp4` file in `frontend/public/videos/hero.mp4`
2. Open `frontend/src/components/sections/Hero.tsx`
3. Find this line and uncomment it:
```tsx
{/* <source src="/videos/hero.mp4" type="video/mp4" /> */}
```
4. Save — video plays automatically as background!

---

## ☁️ Deploy to Production (Free)

### Frontend → Vercel (Free)
```bash
# Option 1: Connect GitHub repo (recommended)
# 1. Push to GitHub
# 2. Go to vercel.com → New Project → Import repo
# 3. Set: NEXT_PUBLIC_API_URL = your Railway URL
# 4. Deploy → get artcad.vercel.app

# Option 2: Vercel CLI
npm i -g vercel
cd frontend
vercel
```

### Backend → Railway (Free tier)
```bash
# 1. Go to railway.app → New Project → Deploy from GitHub
# 2. Select your repo, set root directory to /backend
# 3. Add environment variables from .env.example
# 4. Railway auto-detects Python and deploys
# 5. Copy the Railway URL → set as NEXT_PUBLIC_API_URL in Vercel
```

### Railway Procfile (auto-created)
```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Custom Domain
- Vercel: Settings → Domains → Add `www.artcad.com`
- Follow DNS instructions from Vercel

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET  | `/`                     | Health check |
| POST | `/api/contact`          | Submit contact form |
| GET  | `/api/portfolio`        | Get portfolio items |
| GET  | `/api/portfolio?category=exterior` | Filter by category |
| GET  | `/api/services`         | Get all services |

Interactive API docs: `http://localhost:8000/docs`

---

## 📧 Contact Form Email Setup

To receive emails from the contact form:

1. Go to [Google Account → Security → App Passwords](https://myaccount.google.com/apppasswords)
2. Generate an app password for "Mail"
3. Set in `backend/.env`:
```
SMTP_HOST=smtp.gmail.com
SMTP_USER=your@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx
CONTACT_EMAIL=amnamumtaz402@gmail.com
```

---

## 🔗 Social Links (already in code)
- Instagram: [@artcad14](https://www.instagram.com/artcad14/)
- LinkedIn (Amna): [/in/ARamnamumtaz289](https://www.linkedin.com/in/ARamnamumtaz289/)
- LinkedIn (Artcad): [/in/artcad91](https://www.linkedin.com/in/artcad91/)
- Behance: [Graphic Design Portfolio](https://www.behance.net/gallery/208208761/GRAPHIC-DESIGNING-PORTFOLIO)
