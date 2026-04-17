# Giant Tech Academy — Full-Stack Platform

A complete tech education platform built with **Next.js 14**, **Supabase**, **Paystack**, and **Claude AI**.

---

## What's Included

| Feature | File |
|---|---|
| Public website (7 pages) | `src/app/page.tsx`, `/about`, `/courses`, `/admissions`, `/projects`, `/contact` |
| Signup & Login | `src/app/signup/page.tsx`, `src/app/login/page.tsx` |
| Student Dashboard | `src/app/dashboard/page.tsx` |
| Student Profile | `src/app/profile/page.tsx` |
| My Courses + Paystack enroll | `src/app/my-courses/page.tsx` |
| AI Teacher (Claude-powered) | `src/app/ai-teacher/page.tsx` + `src/app/api/ai-teacher/route.ts` |
| Assignments + File Upload | `src/app/assignments/page.tsx` |
| Admin Dashboard | `src/app/admin/page.tsx` |
| Admin: Courses List | `src/app/admin/courses/page.tsx` |
| Admin: Upload Course | `src/app/admin/courses/new/page.tsx` |
| Admin: Students | `src/app/admin/students/page.tsx` |
| Admin: Grade Assignments | `src/app/admin/assignments/page.tsx` |
| Admin: Payments | `src/app/admin/payments/page.tsx` |
| Paystack Init + Verify | `src/app/api/paystack/` |
| Paystack Webhook | `src/app/api/webhooks/paystack/route.ts` |
| Email (Resend) | `src/lib/resend.ts` |
| Route protection middleware | `src/middleware.ts` |
| Full DB schema + RLS | `supabase/migrations/001_initial_schema.sql` |

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Supabase
1. Go to [supabase.com](https://supabase.com) → Create new project
2. SQL Editor → paste entire `supabase/migrations/001_initial_schema.sql` → Run
3. Storage → Create 5 buckets:
   - `course-thumbnails` (public)
   - `course-videos` (private)
   - `assignment-submissions` (private)
   - `avatars` (public)
   - `projects` (public)
4. Auth → Settings → set **Site URL** to `http://localhost:3000` (dev) or your domain

### 3. Set up Paystack
1. Register at [paystack.com](https://paystack.com)
2. Dashboard → Settings → API Keys → copy **Public Key** and **Secret Key**
3. Dashboard → Settings → Webhooks → Add URL: `https://yourdomain.com/api/webhooks/paystack`
   - Events: `charge.success`

### 4. Set up Anthropic (AI Teacher)
1. [console.anthropic.com](https://console.anthropic.com) → API Keys → Create key

### 5. Set up Resend (Email)
1. [resend.com](https://resend.com) → Add domain `gianttechacademy.com` → Verify DNS
2. API Keys → Create key

### 6. Configure environment
```bash
cp .env.example .env.local
# Fill in all values
```

### 7. Run dev server
```bash
npm run dev
# Open http://localhost:3000
```

### 8. Create your admin account
1. Sign up at `http://localhost:3000/signup`
2. Supabase → Table Editor → `profiles` table
3. Find your row → change `role` from `student` → `admin`
4. Visit `http://localhost:3000/admin`

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    ← Home (public)
│   ├── about/page.tsx
│   ├── courses/page.tsx
│   ├── admissions/page.tsx
│   ├── projects/page.tsx
│   ├── contact/page.tsx
│   ├── login/page.tsx
│   ├── signup/page.tsx
│   ├── dashboard/page.tsx          ← Student portal
│   ├── profile/page.tsx
│   ├── my-courses/page.tsx         ← Paystack enrollment
│   ├── ai-teacher/page.tsx         ← Claude AI chat
│   ├── assignments/page.tsx        ← Submit + view grades
│   ├── admin/
│   │   ├── page.tsx                ← Admin dashboard
│   │   ├── students/page.tsx
│   │   ├── courses/page.tsx
│   │   ├── courses/new/page.tsx    ← Upload course form
│   │   ├── assignments/page.tsx    ← Grade submissions
│   │   └── payments/page.tsx
│   └── api/
│       ├── ai-teacher/route.ts     ← Claude API
│       ├── paystack/initialize/    ← Start payment
│       ├── paystack/verify/        ← Handle callback
│       └── webhooks/paystack/      ← Paystack webhook
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── StudentSidebar.tsx
│   │   └── AdminSidebar.tsx
│   └── shared/
│       └── WhatsAppFloat.tsx
├── lib/
│   ├── supabase/client.ts
│   ├── supabase/server.ts
│   └── resend.ts
├── middleware.ts                    ← Auth route protection
└── types/index.ts                  ← All TypeScript types
```

---

## Deploy to Vercel

```bash
npm i -g vercel
vercel
# Add all env vars in Vercel dashboard
# Set domain: gianttechacademy.com
```

**DNS records** (at your domain registrar):
```
A     @     →  Vercel IP
CNAME www   →  cname.vercel-dns.com
# + Resend MX/TXT/CNAME records for email
```

---

## Contact

- 📱 WhatsApp: +234 7049078075
- ✉️ Email: info@gianttechacademy.com
- 📍 Port Harcourt, Rivers State, Nigeria

---

*Giant Tech Academy © 2026 · Built with Next.js + Supabase + Paystack + Claude AI*
