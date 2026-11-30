# Alex Rivera — Photography

A restrained, responsive photography portfolio, built on the official shadcn Next.js template with preset `b5rR41Mtnc`. The existing study notes at the repository root are unchanged; this directory is the website root.

## Run locally

Use Node.js 22.13+ and pnpm 10+ (development used Node 24 and pnpm 12).

```sh
cd photography-portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Production checks:

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

## Design and editing

Instrument Serif headlines and DM Sans body text are bundled locally with their OFL licenses in `public/fonts/`. Warm paper, muted green, fine rules, and generous margins keep the focus on the photographs. Pricing follows the work and introduction so visitors encounter the photography before session details.

- `lib/content.ts`: name, contact email, biography, gallery captions, categories, alt text, packages, prices, and email subjects.
- `app/page.tsx`: introduction, hero, pricing table, contact, and section order.
- `components/gallery.tsx`: category filters and native modal photo viewer (Escape, keyboard focus, close button, backdrop click).
- `app/portfolio.css`: responsive layouts, typography, image crops, and reduced-motion behavior.
- `app/layout.tsx`: local fonts and search/share metadata.

The template uses the placeholder identity Alex Rivera and the contact address `unbregg@hotmail.com`. To personalize it, update the name, email, and introduction in `lib/content.ts`, the wordmark and signature in `app/page.tsx`, and the search/share identity in `app/layout.tsx`. The biography and photographic specialties are draft copy. Package amounts and deliverables are **illustrative**, visibly labeled on the page, and must be confirmed before publication. Inquiries open the visitor’s email app; no messages are sent or stored by the website.

## Replace every placeholder photograph

All six images are local Unsplash placeholders, not the owner’s work. The page explicitly labels them as placeholders. Replace the following in `public/images/`:

| File          | Placement                   | Suggested replacement                                  |
| ------------- | --------------------------- | ------------------------------------------------------ |
| `hero.jpg`    | Wide opening photograph     | A signature landscape with room for a wide crop        |
| `work-01.jpg` | “Somewhere, slowly”         | A landscape or travel frame                            |
| `work-02.jpg` | “A moment of stillness”     | A portrait, ideally vertical                           |
| `work-03.jpg` | “Into the green”            | A landscape or detail study                            |
| `work-04.jpg` | “When the world goes quiet” | An evening or night photograph                         |
| `about.jpg`   | Beside the biography        | A behind-the-scenes photograph or personal field image |

Update the hero/about descriptions in `app/page.tsx`, and the gallery titles, alt text, dimensions, categories, and notes in `lib/content.ts` to match the actual photographs. Check `object-position` in the stylesheet for crop adjustments. After replacing every sample, remove the placeholder disclosure from `components/gallery.tsx`.

Export sRGB JPEGs, roughly 1920–2400 pixels wide for the hero and 1400–1800 pixels wide for gallery images. Keep enough resolution for large screens without uploading camera originals or private metadata. Next Image reserves space, generates responsive sizes and modern formats, prioritizes the hero, and lazy-loads the rest. No image host credentials or remote image service is needed.

Placeholder source IDs (each at `https://images.unsplash.com/<ID>`):

- Hero: `photo-1476514525535-07fb3b4ae5f1`
- Work 01: `photo-1500530855697-b586d89ba3ee`
- Work 02: `photo-1506794778202-cad84cf45f1d`
- Work 03: `photo-1441974231531-c6227db76b6e`
- Work 04: `photo-1519608487953-e999c86e7455`
- About: `photo-1470770841072-f978cf4d019e`

The source images are subject to the [Unsplash license](https://unsplash.com/license). Replace them with your own work before publishing.

## Template provenance

The first website commit is the unmodified output of:

```sh
pnpm dlx shadcn@latest init --preset b5rR41Mtnc --template next --pointer
```

Direct GitHub cloning timed out in this runtime. The successful invocation used the CLI’s `SHADCN_TEMPLATE_DIR` option pointing at `templates/` extracted from the official `shadcn-ui/ui` main-branch archive. The CLI still created the Next.js project, installed dependencies, and applied the requested preset. The design is a separate commit layered on top.

## Publication

For a local acceptance environment managed by Multica, run `multica env start portfolio` from the repository root. It installs the locked dependencies, builds the production site, and starts it on an allocated local port. The task sidebar shows the URL, status, and logs. The daemon keeps it running after the agent turn ends, for up to 24 hours. Use `multica env stop portfolio` or the sidebar's Stop action to stop it. The localhost URL is accessible on the machine running Multica.

No deployment is configured or performed. For a future deployment, use `photography-portfolio` as the project root, `pnpm build` as the build command, and a Next.js-compatible Node hosting environment. Confirm copy, email, rates, rights, and all replacement photographs before publishing.
