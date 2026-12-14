# Touch Fashion — Backend API

Node.js + Express + PostgreSQL (Prisma ORM) REST API powering the Touch Fashion website: public content endpoints (categories, products, hero slides, testimonials, FAQs, blog, settings), a bulk-quote enquiry form, and a role-based admin panel API.

## Stack

- Node.js + Express 5
- PostgreSQL via Prisma ORM
- JWT auth with role-based access control (RBAC)
- bcryptjs for password hashing, zod for request validation
- multer for image uploads, nodemailer for enquiry email alerts

## Setup

```bash
npm install
cp .env.example .env   # fill in DATABASE_URL, JWT_SECRET, etc.
npx prisma migrate dev --name init
npm run seed            # creates starter categories/products/admin user
npm run dev              # http://localhost:5000
```

Smoke test (server must already be running):

```bash
npm run smoke
```

## Seed data note

`npm run seed` populates:
- Settings with **placeholder** Touch Fashion contact details — update via the admin panel or directly before going live.
- 9 categories and ~347 products, using **temporary placeholder images** downloaded from a competitor reference site for layout purposes only. Replace with Touch Fashion's own product photography before launch.
- 3 clearly-labelled **sample/fictional** testimonials — replace with real customer quotes.
- One `SUPER_ADMIN` account: `admin@touchfashion.in` / `ChangeMe123!` — **change this password immediately** in any shared/deployed environment.

## Roles (RBAC)

| Role | Can manage |
|---|---|
| `SUPER_ADMIN` | Everything, including creating/editing other admin accounts |
| `ADMIN` | Products, categories, hero slides, testimonials, pages, FAQs, blog, settings, enquiries |
| `EDITOR` | Products, FAQs, blog only (no settings, no enquiries, no user management) |

Enforced server-side per-route via `requireAuth` + `requireRole(...)` middleware (`src/middleware/auth.js`) — not just hidden in the UI.

## Public API

| Method | Path | Notes |
|---|---|---|
| GET | `/health` | Liveness check |
| GET | `/api/settings` | Site-wide settings |
| GET | `/api/categories` | All active categories |
| GET | `/api/categories/:slug` | One category |
| GET | `/api/products/:categorySlug` | Products in a category |
| GET | `/api/products/:categorySlug/:productSlug` | One product (+ gallery images) |
| GET | `/api/hero-slides` | Homepage slider |
| GET | `/api/testimonials` | Testimonials |
| GET | `/api/pages/:key` | Generic CMS content block (e.g. `whyChooseUs`) |
| GET | `/api/faqs` | FAQ list |
| GET | `/api/blog` | Published blog posts |
| GET | `/api/blog/:slug` | One blog post |
| POST | `/api/enquiries` | Submit bulk-quote form (rate-limited) |

## Admin API (JWT required, `Authorization: Bearer <token>`)

| Method | Path | Min. role |
|---|---|---|
| POST | `/api/admin/login` | — (rate-limited) |
| GET | `/api/admin/me` | any admin |
| GET/POST/PUT/DELETE | `/api/admin/categories[/:id]` | ADMIN (delete blocked with 409 while the category still has products) |
| GET/POST/PUT/DELETE | `/api/admin/products[/:id]` | ADMIN, EDITOR |
| POST/DELETE | `/api/admin/products/:id/images[/:imageId]` | ADMIN, EDITOR |
| GET | `/api/admin/products/bulk-import/template` | ADMIN, EDITOR — downloads a sample `.xlsx` (product columns + a "Valid Category Slugs" reference sheet) |
| POST | `/api/admin/products/bulk-import` (multipart fields `file` + `images`) | ADMIN, EDITOR — creates/updates up to ~100 products from the filled-in sheet; each row's "Image Filename" is matched by original filename to one of the attached `images`. Returns a per-row created/updated/failed report |
| GET/POST/PUT/DELETE | `/api/admin/hero-slides[/:id]` | ADMIN |
| GET/POST/PUT/DELETE | `/api/admin/testimonials[/:id]` | ADMIN |
| GET/POST/PUT/DELETE | `/api/admin/faqs[/:id]` | ADMIN, EDITOR |
| GET/POST/PUT/DELETE | `/api/admin/blog[/:id]` | ADMIN, EDITOR |
| GET/PUT/DELETE | `/api/admin/pages[/:key]` | ADMIN |
| GET/PUT | `/api/admin/settings` | ADMIN |
| GET | `/api/admin/enquiries` | ADMIN |
| PUT | `/api/admin/enquiries/:id/status` | ADMIN |
| DELETE | `/api/admin/enquiries/:id` | ADMIN |
| GET/POST/PUT | `/api/admin/users[/:id]` | SUPER_ADMIN only |
| POST | `/api/admin/upload` (multipart field `image`, single file) | ADMIN, EDITOR |
| POST | `/api/admin/upload/bulk` (multipart field `images`, up to 50 files) | ADMIN, EDITOR — returns each file's saved path + original filename; assign each to a product via the product update/image endpoints |

`SUPER_ADMIN` always passes every `requireRole` check regardless of the listed roles.

## Folder structure

Feature-based modules: everything about one resource (public routes, admin routes, controllers, zod schema) lives together in one folder, instead of being spread across separate `controllers/`, `routes/`, `schemas/` folders.

```
backend/
  prisma/
    schema.prisma          # all models + AdminRole enum
    seed.js                 # starter data
  src/
    modules/
      categories/           # categories.routes.js, categories.controller.js,
                             # categories.admin.routes.js, categories.schema.js
      products/             # + product image gallery endpoints
      heroSlides/ testimonials/ pages/ faqs/ blog/ settings/
      enquiries/            # public create + admin list/status
      auth/                 # admin login/me (JWT)
      users/                # admin-user management (SUPER_ADMIN only)
      upload/                # multer image upload
    shared/
      config/env.js
      lib/ (prisma client, mailer)
      middleware/ (auth/RBAC, validate, upload, rateLimit, errorHandler)
      utils/ (asyncHandler, ApiError, crudFactory)
    routes/
      index.js               # mounts each module's public router
      admin/index.js          # mounts each module's admin router
    app.js
    server.js
  public/images/             # static images served at /images/...
```

Controllers talk to Prisma directly (no separate service layer) — the app isn't complex enough yet to need that extra indirection. `shared/utils/crudFactory.js` generates list/get/create/update/delete handlers for simple resources (categories, hero slides, testimonials, FAQs, blog) so their admin routers stay a few lines; products/pages/settings/users have hand-written controllers because they need custom logic (category validation, singleton row, image galleries, self-protection on user edits).
