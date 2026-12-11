# Designer portfolio

A portfolio site for an independent industrial design studio, "Ardo Industrial".
The home page opens on a full-screen product render that changes every few
seconds, with slide dots beneath it, the studio name set huge at the bottom left
and a one-line introduction beside it. Behind it is a complete site:

- **Works:** every project in a grid or a list, filtered by category or by the
  projects you have appreciated. The filter lives in the URL; the layout and
  your appreciated projects are kept in the browser.
- **Project pages:** a large render, facts (client, year, role, materials), the
  brief, approach and result, a gallery with a full-screen viewer, process
  steps, numbers and a link to the next project.
- **Other pages:** Services (what the studio does, the five-stage process and
  ways to engage), About (bio, portrait, experience, recognition, clients), a
  journal with topic filter and search, articles, a contact form, a 404 page and
  a live style guide at `/styleguide`.

## Run it

```sh
bun install
bun run dev        # http://localhost:5302 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/designer_portfolio/index.js (Worker)
bun run typecheck
```

## Edit it

- **`src/data.ts` holds every string, project, post and photo.** Start there.
  - `SITE`: studio name, the two lines of the giant hero name, intro, contact details.
  - `PROJECTS`: the works. `featured: true` puts a project in the home page carousel.
  - `SERVICES`, `PROCESS`, `ENGAGEMENTS`, `ABOUT`, `POSTS`: the other pages.
  - `PROJECT_TYPES`, `BUDGETS`, `TIMELINES`: the choices in the contact form.
- **Imagery.** Every image goes through one constant, `PHOTOS`, in
  `src/data.ts`. The 24 `.webp` files in `public/images/` (about 2 MB) are
  generated stand-ins, not real work: a cut-out of each product view, a hero
  close-up of Pebble, four journal covers and a portrait of a fictional
  designer. Replace them with your own photography: point an entry's `src` at
  your file in `public/images/` (or any URL) and update its `alt`.
  - `cutout: true` marks a product shot on a transparent background. It is
    shown whole on the project's tinted well. Other photos fill their frame.
  - Each entry in a project's `views` names its image with `photo`. The first
    view is used on cards, the project header and the next-project link.
    `heroPhoto` sets a different image for the home hero and the project header.
    Journal covers take `{ photo }`.
  - Without a `photo`, or when an image fails to load, the product is drawn as a
    soft SVG "render" instead (`src/components/ProductRender.tsx`): four shapes
    (`puck`, `speaker`, `lamp`, `dial`) in six colour palettes (`TONES`). The
    style guide shows these fallbacks.
- **Pages** are in `src/pages/`; routes are declared in `src/App.tsx` with
  react-router. Pages fade between each other.
- **The design system** (tokens in `src/styles.css`, components in
  `src/components/`) is documented live at
  [`/styleguide`](http://localhost:5302/styleguide), drawn with the real
  components, including pinned hover, focus and pressed states. It is linked
  in the footer.
- **`src/worker/index.ts`** is the Cloudflare Worker:
  - `POST /api/enquiries` checks the contact form and returns `201` with a
    reference, `422` with `fieldErrors` for bad fields, or `400` when the body
    is not a JSON object.
  - `POST /api/subscribe` takes the footer signup (`201` or `422`).
  - `GET /api/health` returns `{ ok: true }`; any other `/api/*` is a JSON `404`.

  The checks live in `src/shared/validation.ts`, which the forms and the Worker
  share. Connect the routes to email, a CRM or a D1 table to keep the enquiries.

## What the browser keeps

All in `localStorage` (keys in `src/lib/storage.ts`): appreciated projects, the
works layout (grid or list), the contact form draft (cleared when it is sent)
and the newsletter signup.

## Motion

The hero image floats gently and slides between products; the name rises in
on load; sections reveal as they scroll in. With reduced motion turned on, the
carousel stops advancing by itself and all of this is switched off.
