# Sai Ashish — Portfolio

A personal portfolio site for Sai Ashish, a full-stack developer. It is a
React + TypeScript app built with Vite and Tailwind CSS. Each project gets a
full case-study page, and the works index can be filtered by category and
switched between grid and list.

## Pages

- **Home:** hero, selected work, services, a "have a project in mind?" call to
  action with the newsletter signup.
- **Work (`/works`):** all projects, filter by category, grid or list view.
  Each project carries a small status badge: live, building or planned.
- **Project (`/works/:slug`):** the brief, approach, result, stats, process and
  links.
- **Services, About, Journal, Contact, 404.**
- **Light and dark mode**, toggled in the nav and saved in the browser.

## Run it

```sh
npm install
npm run dev        # http://localhost:5302
npm run typecheck  # TypeScript check
npm run build      # Cloudflare build: dist/client + dist/designer_portfolio/index.js
npm run build:vercel # Vercel build: dist/
```

## Edit it

- **`src/data.ts` holds every string, project and photo.** Start there.
  - `SITE`: name, role, contact details, social links.
  - `PROJECTS`: the works. `featured: true` puts a project in the home page.
  - `STATUS`: the live / building / planned badge labels and colours.
  - `SERVICES`, `PROCESS`, `ENGAGEMENTS`, `ABOUT`, `POSTS`: the other pages.
- **Imagery:** every image goes through `PHOTOS` in `src/data.ts`. Files live
  in `public/images/`.
- **Pages** are in `src/pages/`; routes are declared in `src/App.tsx`.
- **Design tokens** are in `src/styles.css`. Dark mode overrides the same
  tokens under `html.dark`.

## The Worker (Cloudflare)

`src/worker/index.ts` is the Cloudflare Worker:

- `POST /api/enquiries` validates the contact form and returns `201` with a
  reference, `422` with `fieldErrors` for bad fields, or `400` when the body is
  not a JSON object.
- `POST /api/subscribe` takes the newsletter signup (`201` or `422`).
- `GET /api/health` returns `{ ok: true }`; any other `/api/*` is a JSON `404`.

The checks live in `src/shared/validation.ts`, which the forms and the Worker
share.

## Email service

The forms send email through EmailJS, directly from the browser. The public
key and the service and template ids are set in `src/lib/emailjs.ts` (with an
optional override through `VITE_EMAILJS_*` variables, see `.env.example`).

Edit the ids there if you change your EmailJS service or templates. The
enquiry template expects the variables `name`, `time` and `message`; the
subscribe template uses `subscriber_email`.

The Cloudflare Worker and the Vercel functions in `api/` are no longer used
by the forms, but still answer `/api/health` and validate input if called.

## What the browser keeps

All in `localStorage` (keys in `src/lib/storage.ts`): appreciated projects, the
works layout (grid or list), the contact form draft (cleared when it is sent),
the newsletter signup and the theme (light or dark).

## Deploy

- Cloudflare Sites uses `deploy.json` and `site-manifest.json`.
- Vercel uses `vercel.json` (`build:vercel`, output `dist`).
