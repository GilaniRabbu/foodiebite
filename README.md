# FoodieBite — Frontend

A restaurant booking web application built with Next.js (App Router), React, Redux Toolkit and Tailwind CSS. Customers browse meals, build a reservation, and track their bookings; administrators manage bookings, customers, meals and profile settings from a dashboard.

**Live demo:** <https://foodiebite.vercel.app>

The Express + MongoDB API this app consumes lives in [foodiebite-server](https://github.com/GilaniRabbu/foodiebite-server.git); see its [README](https://github.com/GilaniRabbu/foodiebite-server/blob/main/README.md) for setup.

---

## Key Features

- **Public site** — home page, menu grouped by meal type, meal detail pages, about and contact pages.
- **Booking** — select meals, review per-type subtotals and a grand total, submit a reservation, and land on a confirmation page.
- **Customer dashboard** (`/user`) — activity overview, booking history with status counts, profile and security settings.
- **Admin dashboard** (`/admin`) — booking, revenue, customer and meal counters; booking status management; customers view; meal creation with image upload.
- **Session handling** — silent session restore on reload, automatic token refresh, and role-based dashboard routing.

## Technology Stack

| Category                | Technology                                                |
| ----------------------- | --------------------------------------------------------- |
| Framework               | Next.js (App Router), React 19, TypeScript                |
| Styling                 | Tailwind CSS v4, shadcn/ui components on Radix primitives |
| State                   | Redux Toolkit + redux-persist                             |
| Data fetching           | RTK Query                                                 |
| Forms / charts / toasts | react-hook-form, Recharts, sonner                         |

## Project Structure

```text
.
├── app/                          # Next.js App Router
│   ├── (auth)/                   # /login, /signup
│   ├── (common)/                 # /meals, /meals/[id], /booking, /about-us, /contact
│   ├── (dashboard)/              # /admin/* and /user/* shells
│   ├── layout.tsx                # Root layout: fonts, Redux, AuthBootstrap, header, footer
│   ├── not-found.tsx             # 404 page
│   └── page.tsx                  # Home page (/)
├── components/
│   ├── auth/                     # LoginForm, SignUpForm, AuthBootstrap
│   ├── booking/                  # Booking form, BookingSuccess
│   ├── dashboard/                # admin/, user/ and shared/ (DashboardGuard, sidebars)
│   ├── home/                     # Hero, Menus, meal details, home sections
│   ├── shared/                   # Header, Footer, Logo, Loader
│   └── ui/                       # shadcn/ui components
├── hooks/useLogout.ts            # Shared logout flow
├── lib/
│   ├── authSession.ts            # Refresh-token exchange (single flight)
│   ├── authToken.ts              # In-memory access token store
│   └── utils.ts                  # `cn` class-name helper
├── redux/
│   ├── api/                      # baseApi + authApi, userApi, mealApi, bookingApi
│   ├── slice/                    # authSlice, selectedMealsSlice
│   ├── store.ts                  # Store + redux-persist configuration
│   └── ReduxProvider.tsx         # Provider + PersistGate
├── types/                        # Meal and booking types
├── middleware.ts                 # Redirects /user, /admin and /…/settings shorthands
├── next.config.ts                # Remote image patterns + security headers (CSP)
└── package.json
```

## Installation and Setup

```bash
npm install
```

Create `.env` in the project root:

```dotenv
NEXT_PUBLIC_BASEURL=http://localhost:5001/api/v1
```

The value must include the `/api/v1` suffix and no trailing slash, and the port must match the backend's `PORT`. Because it is a `NEXT_PUBLIC_` variable, it is inlined at build time — changing it requires a restart in development and a rebuild in production.

If the meals sections stay empty, check the browser console for a CSP or CORS error and confirm the backend is running.

| Script          | Description                                                                       |
| --------------- | --------------------------------------------------------------------------------- |
| `npm run dev`   | Dev server with hot reload on <http://localhost:3000>                             |
| `npm run build` | Optimised production build                                                        |
| `npm run start` | Serve the production build                                                        |
| `npm run lint`  | ESLint script (`next lint` is removed in Next.js 16 — use `npx eslint .` instead) |

## Architecture

### State and data fetching

- `redux/store.ts` configures Redux Toolkit with `redux-persist`, whitelisting only `auth` and `selectedMeals`; the RTK Query cache is not persisted.
- `redux/ReduxProvider.tsx` renders the app behind `PersistGate`, so route guards see rehydrated auth state on first paint.
- `redux/api/baseApi.ts` is a single RTK Query API using `NEXT_PUBLIC_BASEURL`; feature slices (`authApi`, `userApi`, `mealApi`, `bookingApi`) inject endpoints and share the tags `Auth`, `User`, `Meal`, `Booking`, so mutations invalidate dependent queries.

### Authentication flow

- The **access token** lives in a module-level variable (`lib/authToken.ts`) — it is never persisted to `localStorage` or a JS-readable cookie, so it is gone on reload.
- The **refresh token** is an `httpOnly` cookie set by the backend. `lib/authSession.ts` trades it for a new access token on startup and on any `401`; concurrent refreshes share a single in-flight request.
- The signed-in **user profile** is kept in the persisted `authSlice` so the UI can render names and route guards before the session is restored.
- On page load, `components/auth/AuthBootstrap.tsx` clears legacy tokens from `localStorage` and, when a persisted user exists, restores the in-memory token (showing a loader meanwhile). Anonymous visitors render immediately.
- `components/dashboard/shared/DashboardGuard.tsx` redirects visitors who are not logged in to `/login` and sends a signed-in user to the dashboard matching their role. This is a client-side convenience check, not a security boundary — authorisation must be enforced by the API.
- `hooks/useLogout.ts` calls `POST /auth/logout` (clearing the server cookie), drops the in-memory token, wipes the RTK Query cache and the persisted user, and navigates to `/login`.

### Booking flow

1. A visitor selects meals on the menu page; `selectedMealsSlice` stores the full meal objects.
2. `/booking` groups them by meal type, shows per-type subtotals and a grand total, and collects guest details.
3. `POST /booking/create` receives meal ids and reservation details; the backend creates one booking per meal type.
4. The selection is cleared and the browser is sent to `/booking/success`.

### Security headers

`next.config.ts` adds `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy` and `X-Frame-Options` to every response. The CSP `connect-src` entry is the **origin** of `NEXT_PUBLIC_BASEURL` (a CSP source with a path but no trailing slash would only match that exact path and block every API route below it). Header and env changes require a rebuild.
