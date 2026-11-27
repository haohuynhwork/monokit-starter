# Web architecture

`apps/web` is one TanStack Start app (Vite, React 19, Tailwind 4) holding
two front ends: the **public site** and the **admin panel**. They share
components and types but load, render and talk to the api differently, so
the code is grouped first by which side uses it. The rules contributors
follow are in `AGENTS.md` ("Layout"); this note says why. The api side is
in `index.md`.

## Two front ends, one app

|                | Public site (`routes/_site*`)              | Admin panel (`routes/admin/`)                 |
| -------------- | ------------------------------------------ | --------------------------------------------- |
| Rendering      | server-rendered (SEO, first paint)         | client only (`ssr: false` in `route.tsx`)     |
| Reaches the api| server functions (`lib/site/public-api.ts`, `API_URL`) | browser `fetch` to same-origin `/api` (`lib/api.ts`) |
| Auth           | guest or site session                      | HttpOnly cookies; `_auth.tsx` requires a session |
| Heavy deps     | none on purpose                            | TinyMCE, media picker (`packages/editor`)     |

Why one app: one deploy, one design system, one set of types, and the site
and panel share block views, product cards and URL helpers. Why keep them
apart inside it: the public site must not ship the panel's editor, forms or
admin api calls. Bundles split per route, so the rule is about imports:
site code never imports admin code.

`/api`, `/serve`, `/assets`, `/storage` and `/socket.io` are proxied to the
api (Vite in dev, `src/start.ts` in production), so the browser only sees
one origin and tokens stay in HttpOnly cookies.

## Where code goes

Code lives as close as possible to the only place that uses it:

| Used by                    | Goes in                                            |
| -------------------------- | -------------------------------------------------- |
| one route / feature        | that route's `-lib/` (e.g. `routes/admin/_auth/pages/-lib/`) |
| the site only, several routes | `routes/_site/-lib/` (UI) or `lib/site/` (non-UI) |
| the panel only, several routes | `lib/admin/` (non-UI)                          |
| both site and panel        | `components/` (UI) or top-level `lib/` (non-UI)    |
| other apps too             | `packages/ui`, `packages/editor`, `packages/contracts` |

The `-` in `-lib/` stops the file router treating it as a route. `components/`
is for shared UI, not for "anything that looks like a component": the site
header, footer (`_site/-lib/site-chrome.tsx`) and page frame
(`_site/-lib/page-frame.tsx`) are site only, so they stay next to the
`_site.tsx` route that uses them.

## Page builder blocks

Blocks are the one big feature both sides own: the site renders them and the
panel edits them. They are grouped by block, not by side
(`components/blocks/<type>/`), each with:

- `<type>.view.tsx`: the site rendering, using `view-kit.tsx`;
- `<type>.form.tsx`: the panel form, using `form-kit.tsx`.

`registry.ts` (labels, icons, places, default props), `block-editor.tsx`
and `block-picker.tsx` are panel only; `block-list.tsx` and
`page-context.ts` are site only. Views never import forms, `form-kit` or
the registry, which keeps panel code out of the site bundle (check the
client build: form strings appear only in admin chunks).

Adding a block: a folder with its view and form, a registry entry, a case in
`block-list.tsx`, an entry in `FORMS` (`block-editor.tsx`), and the api's
`pages/domain/block-types.ts`. The api is the source of truth for props; the
web only mirrors its limits.

## Data and types

- The api answers with a `ResponseEnvelope<T>` (`packages/contracts`);
  `lib/api.ts` and the public-api helpers unwrap it.
- The api resolves asset URLs, so the web never builds storage URLs itself
  (except `/serve/<key>` for picked block images).
- Response shapes are typed in `lib/types.ts` by hand, following the api's
  DTOs. No client codegen yet; add it if the types drift.

## Not used, on purpose

- A global state library: route loaders and component state are enough.
- A separate admin app: the split by route already keeps bundles apart.
- Barrel files (`index.ts` re-exporting a folder): they make it easy to pull
  panel code into the site by accident.
