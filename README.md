# NSR - Full-Stack Developer Portfolio & Secure Admin CMS

<p align="center">
  <img src="./frontend/public/favicon.svg" alt="NSR Logo" width="90" height="90" />
</p>

<p align="center">
  <strong>Modern, dynamic, database-driven developer portfolio and content management system for Nusara Nuwanupul.</strong>
</p>

<p align="center">
  <a href="#system-architecture">Architecture</a> •
  <a href="#technology-stack">Tech Stack</a> •
  <a href="#key-features">Features</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#rest-api-documentation">API Docs</a> •
  <a href="#deployment">Deployment</a>
</p>

---

## 👨‍💻 Developer Profile

- **Name:** Nusara Nuwanupul
- **Brand Identity:** NSR
- **Location:** Matara, Sri Lanka
- **Role:** Computer Science Undergraduate & Full-Stack Developer
- **University:** Uva Wellassa University (BSc in Computer Science and Technology, Expected Graduation: 2027)
- **Passions:** Software Architecture, Full-Stack Web Development, Karate Athlete, Traveling

---

## 🏗️ System Architecture

The project is built on a clean decoupled architecture ensuring high maintainability and security. All content is database-backed in PostgreSQL and dynamically rendered via REST APIs with zero hardcoded entries.

```mermaid
flowchart TD
    subgraph Client ["Frontend (React 18 + TypeScript + Tailwind CSS)"]
        PublicUI["Public Portfolio UI\n- Hero & NSR Terminal Card\n- Dynamic Category Project Filter\n- Interactive Project Details Modal\n- Skills, Experience & Education\n- Karate & Academic Achievements\n- Contact Form with Validation"]
        AdminUI["Protected Admin Management Panel\n- Dashboard Metrics Overview\n- Full CRUD Modules for all entities\n- Direct Image Upload & Status Toggles\n- Visitor Messages Inbox"]
    end

    subgraph API ["REST API Layer (Node.js + Express + TypeScript)"]
        Security["Helmet & CORS & Rate Limiter"]
        AuthGuard["JWT Bearer Authentication & RBAC Guard"]
        ZodValidation["Zod Request Schemas"]
        Controllers["Resource Controllers"]
    end

    subgraph DB ["Database & Storage"]
        PrismaORM["Prisma ORM Client"]
        PostgresDB[("PostgreSQL Database")]
        UploadStorage["Cloudinary / Local Disk Fallback"]
    end

    PublicUI --> Security
    AdminUI --> AuthGuard
    AuthGuard --> Controllers
    Security --> ZodValidation
    ZodValidation --> Controllers
    Controllers --> PrismaORM
    Controllers --> UploadStorage
    PrismaORM --> PostgresDB
```

---

## 🛠️ Technology Stack

| Layer | Stack | Details |
| :--- | :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite | Fast build cycles, strict type definitions, component modularity |
| **Styling** | Tailwind CSS, Lucide React | Cyber-developer aesthetics, dark mode by default, light mode toggle |
| **State & Forms** | Context API, Axios | Centralized authentication and theme states, interceptors for JWT |
| **Backend** | Node.js, Express.js, TypeScript | Layered/MVC REST architecture, async I/O |
| **Database & ORM**| PostgreSQL, Prisma ORM | Relational models, migrations, type-safe queries |
| **Security & Auth**| JWT, `bcryptjs`, `helmet`, `express-rate-limit` | Password hashing (salt factor 12), stateless token auth, rate limiting |
| **File Storage** | Cloudinary / Local Disk Fallback | Multi-image upload for projects, avatars, and certificates |
| **DevOps** | Docker, Docker Compose, Nginx | Multi-stage production containerization |

---

## ✨ Key Features

### 1. Public Portfolio
- **Hero Section**: High-impact developer identity, location pill (*Matara, Sri Lanka*), direct CTA buttons (*View My Work* & *Contact Me*), and interactive terminal preview card.
- **About Section**: Comprehensive narrative highlighting academic studies at **Uva Wellassa University** (BSc CS, Expected 2027), the *Karate Mindset* in software engineering, and global traveling.
- **Skills Section**: Filterable by category (*Frontend, Backend, Databases, DevOps & Cloud, Tools, Soft Skills*) with proficiency bars.
- **Projects Showcase**: Dynamic category tabs (*Full-Stack, Frontend, Backend, Java, Python, AI/ML, IoT, Research*), technology badges, status pills, and interactive **Project Detail Modal**.
- **Experience & Education**: Timeline showing academic records and software engineering trajectory.
- **Achievements & Certifications**: Cards highlighting martial arts (Karate) tournament honors, university admissions, and verified certificates.
- **Contact Form**: Direct message dispatch to `/api/v1/messages` with rate limiting and confirmation alerts.
- **Theme Switcher**: Seamless dark/light mode toggle with preference persistence.

### 2. Admin Management Panel (`/admin/login`, `/admin/dashboard`)
- **Protected Route Guards**: Secured behind JWT authentication with bcrypt password verification.
- **Dashboard Overview**: Real-time metric cards (Total Projects, Featured Projects, Skills, Experiences, Education, Achievements, Unread Messages count).
- **Projects Manager**: Create, Edit, Delete projects, toggle Featured status, add technology tags, and upload project images.
- **Skills Manager**: Full catalog management with proficiency sliders (1–100%) and category assignment.
- **Experience & Education**: Manage work history, university degrees, and graduation dates.
- **Achievements & Certifications**: Manage martial arts honors, sports, and credential URLs.
- **Profile & Bio Settings**: Update headline, bio narratives, location, email, and social links dynamically without altering source code.
- **Messages Inbox**: Review visitor inquiries, mark as read/unread, and reply via email.

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js (v18+)
- PostgreSQL installed and running (or use Docker)

### Option A: Run with Docker Compose (Recommended)

1. Clone the repository:
   ```bash
   git clone https://github.com/nusaranuwanupul/portfolio.git
   cd portfolio
   ```

2. Copy environment file:
   ```bash
   cp .env.example .env
   ```

3. Spin up the entire stack (PostgreSQL, Backend, Frontend):
   ```bash
   docker compose up -d --build
   ```

4. Seed the database:
   ```bash
   docker compose exec backend npm run prisma:deploy
   docker compose exec backend npm run prisma:seed
   ```

5. Access:
   - **Public Portfolio:** [http://localhost](http://localhost)
   - **Admin Panel:** [http://localhost/admin/login](http://localhost/admin/login)
   - **Backend API:** [http://localhost:5000/api](http://localhost:5000/api)

---

### Option B: Run Locally with npm

#### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env to set your PostgreSQL connection string (DATABASE_URL)

# Generate Prisma Client and run migrations
npm run prisma:generate
npm run prisma:migrate

# Seed database with initial profile, skills, and projects
npm run prisma:seed

# Start backend in development mode
npm run dev
```
Backend runs on `http://localhost:5000`.

#### 2. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Start Vite dev server
npm run dev
```
Frontend runs on `http://localhost:5173`.

---

## 🔑 Default Admin Credentials

When the database is seeded (`npm run prisma:seed`), default administrator credentials are created:

- **Username:** `admin`
- **Email:** `admin@nusara.dev`
- **Password:** `AdminPassword123!`
- **Login URL:** `/admin/login`

> **Security Warning:** Change this password immediately from the Admin Console in production!

---

## 📡 REST API Documentation

### Public Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health status and uptime probe |
| `GET` | `/api/v1/profile` | Developer profile info, bio, and social links |
| `GET` | `/api/v1/projects` | List projects (query: `?category=Full-Stack&featured=true&search=react`) |
| `GET` | `/api/v1/projects/:idOrSlug` | Detailed project information with features and tech tags |
| `GET` | `/api/v1/skills` | List skills grouped or flat (`?grouped=true`) |
| `GET` | `/api/v1/experience` | Career timeline records |
| `GET` | `/api/v1/education` | Academic background records |
| `GET` | `/api/v1/certifications`| Certifications and verification links |
| `GET` | `/api/v1/achievements` | Martial arts (Karate) and academic achievements |
| `POST`| `/api/v1/messages` | Submit a contact form message (rate limited) |

### Protected Admin Endpoints (Require `Authorization: Bearer <JWT>`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | Authenticate admin, returns JWT token |
| `GET` | `/api/v1/auth/me` | Verify active session |
| `PUT` | `/api/v1/auth/password` | Change admin password |
| `GET` | `/api/v1/admin/stats` | Dashboard metrics and counts |
| `PUT` | `/api/v1/profile` | Update profile information |
| `POST` | `/api/v1/projects` | Create a new project |
| `PUT` | `/api/v1/projects/:id` | Update project details, images, technologies |
| `DELETE`| `/api/v1/projects/:id` | Delete project |
| `POST / PUT / DELETE` | `/api/v1/skills[/:id]` | Manage skill catalog |
| `POST / PUT / DELETE` | `/api/v1/experience[/:id]` | Manage experience timeline |
| `POST / PUT / DELETE` | `/api/v1/education[/:id]` | Manage education records |
| `POST / PUT / DELETE` | `/api/v1/certifications[/:id]`| Manage certifications |
| `POST / PUT / DELETE` | `/api/v1/achievements[/:id]` | Manage achievements |
| `GET` | `/api/v1/messages` | View visitor inquiries |
| `PATCH`| `/api/v1/messages/:id/read` | Mark message as read/unread |
| `DELETE`| `/api/v1/messages/:id` | Delete message |
| `POST` | `/api/v1/upload` | Upload image (returns secure URL via Cloudinary or disk) |

---

## 🌐 Production Deployment

Refer to the complete [Deployment Guide](./docs/DEPLOYMENT.md) for step-by-step instructions:
- **Frontend** &rarr; [Vercel](https://vercel.com)
- **Backend** &rarr; [Render](https://render.com) or [Railway](https://railway.app)
- **Database** &rarr; [Neon](https://neon.tech) or [Supabase](https://supabase.com)
- **Media Uploads** &rarr; [Cloudinary](https://cloudinary.com)

---

## 🔒 Security Best Practices

- Passwords hashed with `bcryptjs` (salt factor 12).
- Stateless JWT authentication tokens.
- Strict Zod schema input validation across all endpoints.
- `helmet` security HTTP headers applied.
- IP rate limiting enabled on all routes and contact forms.
- Sensitive environment variables (`.env`) excluded via [.gitignore](./.gitignore).

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  Developed by <strong>Nusara Nuwanupul</strong> • Matara, Sri Lanka
</p>
