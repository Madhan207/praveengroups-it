# Praveen Groups of Companies — Corporate Website (`https://praveengroups.in`)

Full-stack corporate web platform for **PRAVEEN GROUPS OF COMPANIES** built with **Next.js (App Router, TypeScript, Tailwind CSS, Three.js / React Three Fiber, Framer Motion)** and **Django / Django REST Framework / PostgreSQL**.

---

## Architecture & Repository Layout

```text
/
├── AGENTS.md                  # Technical & content specification
├── docs/
│   ├── content-inventory.md   # Phase 0 inventory from Website Update.pdf
│   └── decisions.md           # Phased build plan & conflict resolution log
├── deploy/
│   ├── nginx.conf             # Production TLS, rate limiting, connection limits & proxy
│   ├── backup_postgres.sh     # Automated Linux PostgreSQL backup + retention
│   └── backup_postgres.ps1    # Automated Windows PostgreSQL backup + retention
├── frontend/
│   ├── app/                   # Next.js App Router pages, sitemap.ts, robots.ts, loading.tsx
│   ├── components/            # ui/, layout/, sections/, three/, forms/
│   ├── lib/                   # API client (timeouts), Zod schemas, constants, SEO helpers
│   ├── public/images/         # Local images & transparent logos
│   └── Dockerfile
├── backend/
│   ├── config/settings/       # base.py, dev.py, prod.py
│   ├── apps/                  # core, business, services, content, enquiries
│   ├── gunicorn.conf.py       # Multi-worker + gthread concurrency & worker recycling
│   └── Dockerfile
├── docker-compose.yml         # Local PostgreSQL 16 service
├── docker-compose.prod.yml    # Full production stack (Postgres + Django + Next + Nginx)
├── .env.example               # Environment template (never commit real secrets)
└── README.md
```

---

## Security, Concurrency & Crash Protection

- **Database Protection & Resilience:**
  - PostgreSQL persistent connection pooling (`CONN_MAX_AGE=60`, `CONN_HEALTH_CHECKS=True`) with `connect_timeout=5` and `statement_timeout=15000` (15s cap prevents runaway query lockups).
  - Atomic enquiry persistence (`transaction.atomic()`), honeypot anti-spam field, SMTP header-injection sanitization (`\r`/`\n` stripped), and safe custom DRF exception handler (`apps.core.exceptions.custom_exception_handler`) returning clean `503`/`500` JSON without stack traces.
  - Strict image upload validation (`apps.core.validators.validate_uploaded_image`): `.jpg`/`.jpeg`/`.png`/`.webp` only, max 5 MB, Pillow `Image.verify()` magic-byte verification.
- **Multi-User Concurrency & Anti-Crash Controls:**
  - Gunicorn `gthread` workers (`workers = 2*CPU+1`, `threads = 4`, `max_requests = 1000` with jitter) to recycle workers cleanly and prevent memory growth.
  - Nginx rate limits (`api_limit`, `enquiry_limit`, `admin_limit`), connection caps (`limit_conn`), `client_max_body_size 5M`, and strict upstream timeouts.
  - Next.js API client enforces `AbortSignal.timeout(8000)` on server reads and `AbortSignal.timeout(15000)` on form submissions, preventing stalled worker threads.
- **HTTP Security Headers:**
  - Configured in both `frontend/next.config.ts` and `deploy/nginx.conf`: CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.

---

## Local Development Setup

### 1. Start PostgreSQL (Recommended)
```bash
docker compose up -d
```
> **Note:** If Docker is unavailable locally during development, set `USE_SQLITE_FALLBACK=True` in `.env` (`dev.py` only; `prod.py` strictly requires PostgreSQL).

### 2. Backend Setup (Django + DRF)
```bash
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy ..\.env.example ..\.env
python manage.py migrate
python manage.py seed_praveengroups
python manage.py createsuperuser
python manage.py runserver 8000
```

### 3. Frontend Setup (Next.js)
```bash
cd frontend
npm install
npm run dev
```

---

## Verification Commands

### Backend
```bash
cd backend
.\.venv\Scripts\python.exe manage.py check
.\.venv\Scripts\python.exe manage.py test
```

### Frontend
```bash
cd frontend
npm run typecheck
npm run lint
npm run build
```

---

## Database Backup & Restore (PostgreSQL)

### Automated Backups
- **Linux (`cron`):** Run `./deploy/backup_postgres.sh` daily (verifies archive integrity via `pg_restore --list` and retains the last 14 days).
- **Windows (Task Scheduler):** Run `.\deploy\backup_postgres.ps1`.

### Manual Backup & Restore
```bash
pg_dump -h localhost -U praveengroups_user -d praveengroups -F c -f backup.dump
pg_restore -h localhost -U praveengroups_user -d praveengroups --clean --if-exists backup.dump
```

---

## Production Hosting (`docker-compose.prod.yml` or Bare Metal)

1. Copy `.env.example` to `.env`, set `DJANGO_SETTINGS_MODULE=config.settings.prod`, a strong `SECRET_KEY`, PostgreSQL credentials, `ALLOWED_HOSTS=praveengroups.in,www.praveengroups.in`, and optionally a custom `DJANGO_ADMIN_URL` (e.g. `secure-cms-portal/`).
2. Provision TLS certificates (`/etc/letsencrypt/live/praveengroups.in/`) and launch with Docker Compose:
   ```bash
   docker compose -f docker-compose.prod.yml up -d --build
   docker compose -f docker-compose.prod.yml exec backend python manage.py migrate
   docker compose -f docker-compose.prod.yml exec backend python manage.py seed_praveengroups
   docker compose -f docker-compose.prod.yml exec backend python manage.py collectstatic --noinput
   docker compose -f docker-compose.prod.yml exec backend python manage.py createsuperuser
   ```
3. In Django Admin, publish verified items as they become available (exact street address/PIN & Google Maps embed, confirmed WhatsApp number, verified GSTIN/MSME/CIN numbers, legal sign-off on Privacy Policy & Terms, Leadership, Careers, Blog/Insights, and Portfolio).
