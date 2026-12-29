<div align="center">

# CareerGap

### AI-Assisted Career Skill-Gap Analyzer with Verified Human Review

Upload a PDF resume, benchmark extracted technical skills against curated engineering career profiles using deterministic scoring, and receive a human-verified final readiness report.

<p>
  <a href="https://github.com/CUET-Synesis-IT/careergap/actions/workflows/ci.yml">
    <img src="https://github.com/CUET-Synesis-IT/careergap/actions/workflows/ci.yml/badge.svg" alt="CI Status" />
  </a>
  <a href="https://careergap-five.vercel.app">
    <img src="https://img.shields.io/badge/Live%20Demo-careergap--five.vercel.app-10b981?style=flat&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat&logo=next.js&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/Express-5-374151?style=flat&logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169e1?style=flat&logo=postgresql&logoColor=white" alt="PostgreSQL 16" />
  <img src="https://img.shields.io/badge/Redis-7-dc382d?style=flat&logo=redis&logoColor=white" alt="Redis 7" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-f59e0b?style=flat" alt="MIT License" />
  </a>
</p>

<p>
  <a href="https://careergap-five.vercel.app"><strong>🌐 Live Demo</strong></a>
  &nbsp;•&nbsp;
  <a href="#-end-to-end-product-walkthrough"><strong>🎬 Video Walkthrough</strong></a>
  &nbsp;•&nbsp;
  <a href="#-live-demo--sandbox-accounts"><strong>🔑 Demo Accounts</strong></a>
  &nbsp;•&nbsp;
  <a href="#-architecture"><strong>🏗️ Architecture</strong></a>
  &nbsp;•&nbsp;
  <a href="#-quick-start"><strong>🚀 Quick Start</strong></a>
  &nbsp;•&nbsp;
  <a href="#-documentation"><strong>📚 Docs</strong></a>
</p>

</div>

---

## 🎬 End-to-End Product Walkthrough

Click the preview below to watch the full **1080p HD walkthrough (`1m 38s`)** covering the Candidate, Reviewer, and Super Admin workflows end to end on the live deployment.

<div align="center">
  <a href="docs/assets/careergap-demo.mp4">
    <img src="docs/assets/careergap-preview.gif" alt="CareerGap End-to-End Product Walkthrough Preview" width="900" />
  </a>
  <p>
    <a href="docs/assets/careergap-demo.mp4"><strong>▶️ Watch Full 1080p HD Walkthrough (1m 38s MP4)</strong></a>
    &nbsp;&nbsp;|&nbsp;&nbsp;
    <a href="https://careergap-five.vercel.app"><strong>🌐 Try Live Deployment</strong></a>
  </p>
</div>

<details>
<summary><strong>📸 View Role-by-Role Screenshots</strong></summary>

<br />

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/screen-ai-baseline.png" alt="AI Baseline Match Score and Extracted Skills" />
      <br />
      <strong>01. AI Baseline Evaluation</strong><br />
      <sub>Extracted technical skills & deterministic 72.2% initial match score</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/screen-reviewer-audit.png" alt="Human Reviewer Audit Form" />
      <br />
      <strong>02. Human Reviewer Audit</strong><br />
      <sub>Lock-protected queue task with score calibration, skill tags & notes</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/screen-verified-report.png" alt="Published Human-Verified Final Report" />
      <br />
      <strong>03. Published Verified Report</strong><br />
      <sub>Final 76.2% human-verified result (+4.0% calibrated) & AI baseline toggle</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/screen-admin-governance.png" alt="Super Admin Reviewer Management" />
      <br />
      <strong>04. Super Admin Governance</strong><br />
      <sub>Provision, activate, and deactivate reviewer accounts</sub>
    </td>
  </tr>
</table>

</details>

---

## 🔑 Live Demo & Sandbox Accounts

Try the full workflow immediately at **[careergap-five.vercel.app](https://careergap-five.vercel.app)** using the built-in one-click **"Fill Demo Credentials"** button on `/login` (or the credentials below):

| Role | Email | Password | Default Route |
| :--- | :--- | :--- | :--- |
| **`USER`** *(Candidate)* | `user@careergap.demo` | `DemoUser123!` | `/dashboard` |
| **`REVIEWER`** *(Expert)* | `reviewer@careergap.demo` | `DemoReviewer123!` | `/reviewer/tasks` |
| **`SUPER_ADMIN`** *(Admin)* | `admin@careergap.demo` | `DemoAdmin123!` | `/admin/reviewers` |

> **Tips for testing the live sandbox:**
> - **Sample PDF included:** On `/analyze`, click **Download Sample Resume PDF** (`/sample-resume.pdf`) if you don't have a resume handy.
> - **Automatic sandbox reset:** A scheduled GitHub Actions workflow (`.github/workflows/demo-reset.yml`) resets the demo dataset every 12 hours via `/api/internal/demo-reset`.
> - **Free-tier cold start:** The backend sleeps when idle, so the very first login request may take ~30 seconds to wake up.

---

## ✨ Why CareerGap?

Purely generative resume screeners often drift, hallucinate skills, or produce inconsistent match percentages between identical runs. CareerGap isolates AI to the single task it does best and wraps it in deterministic math and human accountability:

1. **Bounded AI Extraction** — Google Gemini receives parsed resume text strictly to extract technical skills into a normalized list. The LLM never decides scores or pass/fail verdicts.
2. **Deterministic Canonical Matching** — The backend scoring engine (`backend/src/services/scoring.service.ts`) applies `NFKC` + canonical normalization and computes a reproducible `matched / required × 100` percentage rounded to two decimals, paired with skill importance tiers (`HIGH`, `MEDIUM`, `LOW`).
3. **Distributed-Locked Human Review** — Completed AI baselines enter a reviewer queue protected by 15-minute exclusive claim locks. Subject-matter reviewers audit the extraction, calibrate scores/skills, leave notes, and publish the final verified result.

---

## 🏗️ Architecture

CareerGap is built as a clean **Modular Monolith** with strict separation between the client UI, REST API, AI provider abstraction, relational persistence, and caching/locking layer.

```mermaid
flowchart LR
  subgraph Clients["Role-Based Users"]
    U["Candidate (USER)"]
    R["Reviewer (REVIEWER)"]
    A["Admin (SUPER_ADMIN)"]
  end

  subgraph FE["Frontend (Next.js 16 App Router)"]
    UI["React 19 • Tailwind CSS • TanStack Query"]
  end

  subgraph BE["Backend REST API (Express 5 + TypeScript)"]
    API["Auth & RBAC Middleware"]
    PDF["PDF Parser (pdf-parse)"]
    AI["AI Provider (Google Gemini)"]
    SCORE["Deterministic Scoring Engine"]
    LOCK["Review Queue & Lock Service"]
  end

  subgraph Data["Data & Cache Layer"]
    PG[("PostgreSQL 16 (Prisma ORM)")]
    RD[("Redis 7 (Profile Cache & Locks)")]
  end

  U --> UI
  R --> UI
  A --> UI
  UI -->|"Authenticated REST (/api/*)"| API
  API --> PDF
  API --> AI
  API --> SCORE
  API --> LOCK
  SCORE --> PG
  LOCK --> PG
  LOCK --> RD
  API --> RD
```

For deep-dive architectural details, see [docs/architecture.md](docs/architecture.md).

---

## 👥 Role-Based Access & Capabilities

All authorization and ownership checks are enforced server-side on the Express API.

| Capability | `USER` | `REVIEWER` | `SUPER_ADMIN` |
| :--- | :---: | :---: | :---: |
| Upload PDF resumes *(text extracted; raw file not stored)* | ✅ | — | — |
| Run AI skill extraction & deterministic matching | ✅ | — | — |
| View personal dashboard, history & verified reports | ✅ | — | — |
| Browse open review queue & claim tasks (15-min lock) | — | ✅ | — |
| Calibrate scores, edit skills & publish final reviews | — | ✅ | — |
| Release claimed tasks back to queue | — | ✅ | — |
| Provision, activate & deactivate reviewer accounts | — | — | ✅ |

---

## 🎯 Predefined Engineering Career Catalog

CareerGap ships with **10 seeded career skill profiles** cached in Redis for fast retrieval:

| Career Profile | Slug | Career Profile | Slug |
| :--- | :--- | :--- | :--- |
| **Backend Engineer (Node.js)** | `backend_engineer` | **Full-Stack Engineer** | `fullstack_engineer` |
| **Frontend Engineer** | `frontend_engineer` | **Mobile Engineer** | `mobile_engineer` |
| **AI/ML Engineer** | `ai_ml_engineer` | **Cloud Engineer** | `cloud_engineer` |
| **DevOps Engineer** | `devops_engineer` | **QA / SDET Engineer** | `qa_sdet_engineer` |
| **Data Engineer** | `data_engineer` | **Cybersecurity Engineer** | `cybersecurity_engineer` |

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, TanStack Query, React Hook Form, Zod, Recharts, Lucide React |
| **Backend** | Node.js 20+, Express 5, TypeScript, Prisma ORM, JWT + `bcrypt`, `pdf-parse`, Multer, Zod, Helmet, CORS |
| **Data & Cache** | PostgreSQL 16 (primary relational store), Redis 7 / Redis Stack (career profile cache & concurrent review locks) |
| **AI Layer** | Google Gemini API via pluggable provider abstraction |
| **Infrastructure & CI** | Docker & Docker Compose, GitHub Actions (CI + 12h demo reset workflow) |
| **Testing & Quality** | Vitest, Supertest, ESLint, Prettier |

---

## 📁 Repository Structure

```text
careergap/
├── .github/workflows/
│   ├── ci.yml                # Backend & Frontend CI (lint, build, migrate, seed, test)
│   └── demo-reset.yml        # Scheduled 12h demo database reset trigger
├── backend/                  # Express 5 + TypeScript + Prisma REST API
│   ├── prisma/               # Schema, migrations, and seed entry point
│   ├── src/                  # Routes, controllers, services, middleware, AI providers
│   ├── tests/                # Vitest + Supertest unit & integration tests
│   └── Dockerfile            # Production backend container image
├── frontend/                 # Next.js 16 App Router client application
│   ├── app/                  # Public, (user), (reviewer), and (admin) route groups
│   ├── components/           # Navigation, analysis charts, uploader, review forms
│   ├── context/              # Auth context provider
│   ├── lib/                  # API client modules, helpers, and TypeScript types
│   ├── public/               # Static assets including sample-resume.pdf
│   └── Dockerfile            # Production frontend container image
├── docs/
│   ├── assets/               # Walkthrough MP4, inline GIF preview, and role screenshots
│   ├── api-documentation.md
│   ├── architecture.md
│   ├── backend-plan.md
│   ├── database-schema.md
│   ├── development-guide.md
│   └── frontend-plan.md
├── docker-compose.yml        # Orchestrates PostgreSQL, Redis, Backend, and Frontend
├── LICENSE                   # MIT License
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v20.x+ and **npm** v10.x+
- **Docker Engine** v24.x+ and **Docker Compose** v2.x+
- **Git**

### Option 1: Docker Compose (Recommended)

```bash
git clone https://github.com/CUET-Synesis-IT/careergap.git
cd careergap

# 1. Configure environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
# (Set AI_API_KEY in backend/.env to a valid Google Gemini API key)

# 2. Build and start all services
docker compose up -d --build
```

Services will be available at:
- **Frontend App:** `http://localhost:3000`
- **Backend REST API:** `http://localhost:5000/api`
- **Redis Insight:** `http://localhost:8001`

### Option 2: Local Development

```bash
# 1. Start PostgreSQL & Redis via Docker
docker compose up -d postgres redis

# 2. Setup and run backend
cd backend
npm ci
npx prisma generate
npx prisma migrate dev
npm run prisma:seed
npm run dev

# 3. In a new terminal, setup and run frontend
cd ../frontend
npm ci
npm run dev
```

For full configuration details, see [docs/development-guide.md](docs/development-guide.md).

---

## 🔐 Environment Variables

Both `backend/` and `frontend/` maintain their own `.env` files based on their respective `.env.example` templates:

- **`backend/.env`** — Database URL, Redis URL, JWT secret/expiry, CORS origin, AI provider config (`AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`, `AI_TIMEOUT_MS`), upload limits, and initial admin/demo reset config.
- **`frontend/.env`** — `NEXT_PUBLIC_API_URL` pointing to your backend API base (e.g. `http://localhost:5000/api`).

> **Security Note:** Never commit `.env` files, JWT secrets, database credentials, or AI API keys to source control.

---

## 🧪 Testing & CI Verification

GitHub Actions (`.github/workflows/ci.yml`) runs full validation on every push and pull request across PostgreSQL 16 and Redis 7 service containers.

```bash
# Backend checks (lint, build, Vitest + Supertest suite)
cd backend
npm run lint
npm run build
npm test

# Frontend checks (lint, production Next.js build)
cd ../frontend
npm run lint
npm run build
```

---

## 📚 Documentation

| Document | Description |
| :--- | :--- |
| [docs/architecture.md](docs/architecture.md) | System design, data flow, and architectural principles |
| [docs/api-documentation.md](docs/api-documentation.md) | REST endpoints, request/response schemas, and error codes |
| [docs/database-schema.md](docs/database-schema.md) | Entity-relationship models, constraints, and indexes |
| [docs/backend-plan.md](docs/backend-plan.md) | Backend service specifications and concurrency strategy |
| [docs/frontend-plan.md](docs/frontend-plan.md) | Frontend page specs, states, and role-based user flows |
| [docs/development-guide.md](docs/development-guide.md) | Local development setup and contributor guidelines |

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
