# @studio-cataplasma/ui

Studio Cataplasma's design-system component library, extracted from
[cataplasma.net](https://cataplasma.net)'s `styles/tokens.css` and `components/ui/`. This repo is
the library only — it does not consume anything from cataplasma.net at runtime, and the website
project that will eventually consume this library is a separate effort (not started here).

## Publishing: git dependency, no build step

There's no private npm registry for this project, and the future consuming website repo is a
separate repo (not a workspace sibling), so a plain workspace link isn't available across repos.
A **git dependency** needs zero publishing infrastructure while still giving a consumer a pinned
ref:

```json
{
  "dependencies": {
    "@studio-cataplasma/ui": "git+https://github.com/<you>/studio-cataplasma-ui.git#v0.1.0"
  }
}
```

(During early local development, a `"file:../studio-cataplasma-ui"` or `pnpm link` works the same
way without needing a remote yet.)

The package ships **TypeScript source, no build step** — `exports` in `package.json` points
straight at `src/*`. A consuming Next.js app must transpile it:

```ts
// next.config.ts
const nextConfig = { transpilePackages: ["@studio-cataplasma/ui"] };
```

This avoids maintaining a bundler/build pipeline for a library with exactly one consumer type
(Next.js apps using the same React/Next versions). If this library ever gets more consumers with
different toolchains, revisit and add a real build step (tsup/tsc) plus npm publishing.

## Tokens

`src/styles/tokens.css` is copied verbatim from cataplasma.net's `styles/tokens.css` — same Figma
variable names (WEB code syntax), same values. Update it here when the Figma variables change,
the same way cataplasma.net's copy is updated; the two should be re-synced by hand until an export
automation exists.

`src/styles/global.css` is a minimal, library-local example of the non-token base CSS these
components need (the `nav-columns`/`nav-compact` custom variants, the `html`/`body` base rules,
the `a { color }` rule). A consuming app should have its own `globals.css` that imports
`tokens.css` the same way cataplasma.net's `app/globals.css` does — `global.css` here exists so
the gallery app has one, and as a copyable starting point.

**Important — `@source`:** Tailwind v4's automatic content scanning does not look inside
`node_modules`, so a consumer's Tailwind build will never see this package's `.tsx` files and will
silently drop any utility class that's used *only* inside a component (e.g. `text-link-inverse`,
`border-b-3`) — the class renders with no styles and the element falls back to whatever cascades
from `@layer base` (this is exactly how the gallery's axe-core run first caught a real
coral-on-dark-nav contrast failure: the color utility wasn't generated at all). `global.css`
already adds `@source ".."` to cover this when a consumer imports it directly. An app that builds
its own CSS entry instead must add the same rule itself, pointing at this package's `src`:

```css
@source "../node_modules/@studio-cataplasma/ui/src";
```

## Components

### Ported verbatim (same markup, classes, and behavior as cataplasma.net)

`Button`, `Icon` (+ `iconNames`/`IconName`), `IconButton`, `NavLink`, `NavGroup`, `RandomTagline`,
`MetaItem`, `ProjectImage`, `ProjectVideo` (+ `VideoSource`/`VideoRendition`/`pickRendition`),
`ProjectMedia`, `ProjectCard`, `LightboxProvider`/`LightboxTrigger`, `ScrollTop`, `MobileNav`,
`cx`/`isExternal`, `showModalWithoutRing`.

### Aliased to match the design-system doc's naming

`doc/design-system.md`'s component inventory names some things slightly differently than the
source code does — these are the *same* implementation, just also exported under the doc's name:

- `MetaBlock` — alias of `MetaItem`.
- `ContactLink` — alias of `NavLink` (contact entries in the source are just `NavLink` with an
  `icon`; there was never a separate implementation). The *data shape* `{ label, href, icon }` is
  exported as the type `ContactLinkData` instead, since `ContactLink` the value (component) and
  `ContactLink` the type can't share one name as a public export from the same barrel.

### Adapted from source (content decoupling)

`Nav` and `Intro` import `profile`, `taglines`, and `contactLinks` directly from
`@/content/site` in cataplasma.net — that's portfolio-specific data wiring that has no place in a
reusable library. Here they take the same data as **props** instead, with markup and behavior
otherwise unchanged. (`Intro`'s `aria-label` also changed from `"About Ricardo"` to the generic
`"About"`, since a library component shouldn't hard-code a person's name — consistent with
design-system.md's "Components carry no hard-coded branding" rule.)

### Net-new (did not exist as separate components in the source)

The design-system doc's inventory lists a few things the source code never broke out on their
own — these were extracted or built fresh, kept deliberately minimal, and are called out with a
comment at the top of each file:

- **`Avatar`** — extracted from the repeated `<Image ... rounded-full object-cover />` markup
  inlined in `Profile` (64px) and `MobileNav` (40px). Same classes, parameterized by size.
- **`Link`** — a generic inline body-copy link (`tone: accent | inverse`). The source never had
  one; body links are plain `<a className="underline underline-offset-2">` tags in
  `content/projects.tsx` (Tailwind v4's preflight resets `a { text-decoration: inherit }`, so that
  underline is explicit, not a browser default — easy to miss when porting by eye). `Link`
  centralizes that exact class pair for both tones: `accent` also needs it for WCAG 1.4.1 (color
  isn't the only cue), and `inverse` needs it too — coral-on-dark-nav body text is only 2.8:1
  against surrounding inverse text, under the 3:1 a color-only cue would need.
- **`Section`, `Container`, `Stack`, `Grid`** (`src/layout/`) — thin layout primitives with no
  literal precedent in the source (layout was ad-hoc Tailwind classes per component). Built only
  from the same token-based utilities (`gap-*`, `max-w-*`, `grid-cols-*`) already used elsewhere.

## Gallery

`gallery/` is a Next.js app, in this repo's internal pnpm workspace, used only for visual and
accessibility testing of the library — not a consumer-facing demo and not shipped.

```sh
pnpm install
pnpm --filter gallery dev     # http://localhost:3000
pnpm --filter gallery build
pnpm --filter gallery test:a11y   # axe-core via Playwright, against every gallery route
```
