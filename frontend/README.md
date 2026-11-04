# Skilconomy Platform — Frontend Foundation (FE-01)

Production-quality frontend foundation for the Skilconomy digital platform. Built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui accessible primitives, and a shared design token system supporting **Corporate / Labs**, **Services**, and **Training** experiences.

---

## 1. Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Server Components by default)
- **Runtime & UI**: React 19, TypeScript (strict mode enabled)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with centralized CSS custom properties
- **UI Primitives**: [shadcn/ui](https://ui.shadcn.com/) architecture on accessible [Radix UI](https://www.radix-ui.com/) primitives
- **Icons**: [lucide-react](https://lucide.dev/)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) and [Zod](https://zod.dev/)
- **Animation**: [Motion](https://motion.dev/) (standardized single animation library; lightweight CSS transitions used for standard state changes)
- **Package Manager**: `npm`

---

## 2. Project Structure

```text
skilconomy-services/
├── frontend/
│   ├── app/
│   │   ├── (corporate)/                # Corporate website & Labs (root: /)
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── services/                   # Services experience (/services)
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── training/                   # Training Academy (/training)
│   │   │   ├── page.tsx
│   │   │   ├── programmes/
│   │   │   │   └── page.tsx
│   │   │   └── programmes/
│   │   │       └── [slug]/
│   │   │           └── page.tsx
│   │   ├── dashboard/                  # Student dashboard (/dashboard)
│   │   │   └── page.tsx
│   │   ├── globals.css                 # Design tokens & Tailwind theme variables
│   │   ├── layout.tsx                  # Root layout (Navbar, Footer, SEO)
│   │   └── not-found.tsx               # 404 handler
│   ├── components/
│   │   ├── ui/                         # Reusable accessible UI primitives (shadcn)
│   │   │   ├── alert.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── skeleton.tsx
│   │   │   └── textarea.tsx
│   │   ├── layout/                     # Structural layout components
│   │   │   ├── Container.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── PageHeader.tsx
│   │   │   └── Section.tsx
│   │   └── shared/                     # Cross-feature feedback states
│   │       ├── EmptyState.tsx
│   │       ├── ErrorState.tsx
│   │       └── LoadingState.tsx
│   ├── lib/
│   │   ├── api/                        # Centralized API client foundation
│   │   │   ├── client.ts
│   │   │   ├── endpoints.ts
│   │   │   └── errors.ts
│   │   ├── auth/                       # Clean auth & token storage abstraction
│   │   │   └── index.ts
│   │   ├── host-routing.ts             # Host resolution & domain mapping
│   │   └── utils/
│   │       ├── cn.ts                   # Tailwind class merge utility
│   │       └── formatters.ts           # Currency, date, and text formatters
│   ├── types/
│   │   ├── api.ts                      # Request, response & error contracts
│   │   └── index.ts                    # Domain models (Services, Programmes, Session)
│   ├── middleware.ts                   # Minimal host scope header injector
│   ├── components.json                 # shadcn/ui configuration
│   ├── .env.example                    # Environment template
│   ├── package.json
│   └── tsconfig.json
```

---

## 3. Host-Based Routing Architecture

The application is structured to serve three primary touchpoints from a single Next.js codebase without requiring duplicate deployments:

| Scope | Production Domain | Base Route | Local Development | Description |
|---|---|---|---|---|
| **Corporate / Labs** | `skilconomy.com` | `/` | `http://localhost:3000/` | Corporate overview, company profile, and innovation labs |
| **Services** | `services.skilconomy.com` | `/services` | `http://localhost:3000/services` | Enterprise engineering capabilities, scoping & quotations |
| **Training** | `training.skilconomy.com` | `/training` | `http://localhost:3000/training` | Academy programmes, cohorts, and student admissions |

- **Host Resolution**: Handled centrally via `lib/host-routing.ts` (`resolveHostScope()`).
- **Middleware**: A lightweight, non-intrusive middleware (`middleware.ts`) detects incoming hostnames and sets the `x-skilconomy-scope` header for Server Components without creating redirect loops or breaking local development.
- **Local Usability**: All routes remain directly accessible locally via standard pathname routes (`/services`, `/training`, `/dashboard`).

---

## 4. Design System Tokens

The brand identity uses **Skilconomy Blue (`#007AFF`)** as its primary anchor. Tokens are defined in `app/globals.css` with dark mode support:

- `--brand-primary`: `#007AFF`
- `--brand-primary-hover`: `#0066D6`
- `--brand-primary-active`: `#0052B3`
- `--brand-primary-muted`: `rgba(0, 122, 255, 0.1)`
- Semantic surfaces: `--background`, `--surface`, `--card`, `--border`, `--input`
- Semantic state indicators: `--destructive`, `--success`, `--warning`, `--info`
- Standard radii: `sm` (6px), `md` (8px), `lg` (12px), `xl` (16px), `2xl` (24px)

---

## 5. API Client Foundation

The API layer is centralized under `lib/api/`:

- **Client (`lib/api/client.ts`)**: Type-safe wrapper over `fetch` providing `get`, `post`, `put`, `patch`, and `delete`. Supports cancellation via `AbortSignal`, JSON parsing, Bearer token injection, and structured error responses.
- **Error Handling (`lib/api/errors.ts`)**: Typed `ApiClientError` class normalizing HTTP status codes (401, 403, 404, validation errors, and network disconnects).
- **Catalog (`lib/api/endpoints.ts`)**: Provisional API v1 routes aligned with the backend Django service contract.

### Phase 1 authentication and public applications

- Login uses `POST /auth/login/`. Password recovery uses `POST /auth/password-reset/` and `POST /auth/password-reset/confirm/`; accepted students set an initial password with `POST /auth/set-password/`.
- The student dashboard checks the bearer token against the existing `GET /auth/me` catalog route and requires the returned user role to be `student`. This is a frontend usability guard only; backend authorization remains authoritative.
- Training applications are submitted publicly to the catalog route `POST /training/applications`. The backend must accept the application fields sent by the form and email a signed application-status link. The route and payload are provisional until confirmed against the backend contract; failures remain visible in the form.
- No application-status page is present in this frontend. Its public route and the backend signed-link validation contract remain outstanding; when implemented, it must rely on the signed link rather than the normal student login guard.
- Service enquiries, consultation requests, and training waitlists remain public and do not require a user account.
- The authentication endpoints and authorization behavior are backend dependencies delivered by BE1-13. When unavailable on staging, use the OpenAPI mock; the frontend does not simulate successful authentication or account provisioning.

---

## 6. Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Required | Default | Description |
|---|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | **Yes** | `http://localhost:8000/api/v1` | Backend REST API root URL |
| `NEXT_PUBLIC_API_URL` | No | `http://localhost:8000/api/v1` | Backward-compatibility alias for CI |
| `NEXT_PUBLIC_APP_URL` | No | `http://localhost:3000` | Canonical app URL for metadata |

> **Security Note**: Never commit `.env.local` or server secrets to Git. Only variables prefixed with `NEXT_PUBLIC_` are exposed to the client browser.

---

## 7. Development & Verification Commands

From the `frontend/` directory:

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:3000)
npm run dev

# Run TypeScript checks
npm run type-check

# Run ESLint
npm run lint

# Build production bundle
npm run build
```
