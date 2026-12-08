# Service Card Navigation Report

## Summary

Updated the `WorksWheel` service cards (including **"WEB & DIGITAL PLATFORMS"**) so the entire card surface acts as a single semantic navigation link to its corresponding service detail page without pointer-capture interference, nested links, or visual regressions.

## Files Changed

- `src/components/ui/works-wheel.tsx`
  - Added a `6px` drag-threshold guard (`dragStart`, `didDrag`) on the desktop wheel stage (`stageRef`) so `setPointerCapture` is only activated when dragging vertically. Normal clicks anywhere inside the card propagate cleanly to the wrapping `<Link>` without being swallowed, while drags suppress accidental link navigation on release.
  - Set `pointerEvents: "none"` on culled back-face wheel cards (`m > 0.5 && Math.abs(d) > CULL`) so invisible cards never intercept pointer events.
  - Added `cursor-pointer`, restrained hover feedback (`group-hover:-translate-y-0.5`, `group-hover:brightness-[1.03]`, `group-hover:shadow-[0_24px_56px_-12px_rgba(72,11,32,0.34)]`, `group-hover:text-[#D90832]` on the `Explore ↗` pill), and a visible keyboard focus ring (`focus-visible:ring-2 focus-visible:ring-[#480B20] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF3DF]`) on both mobile and desktop `<Link>` wrappers.
  - Added `aria-label="Explore ${item.title}"` to card links and kept `Explore ↗` as a non-interactive visual `<span>` inside the `<Link>` (zero nested `<a>` or `<button>` elements).

## Destination Route

- **"WEB & DIGITAL PLATFORMS"** (`slug: "digital-platforms"`) navigates to existing SSG route `/services/digital-platforms` (`src/app/services/[slug]/page.tsx`).

## Verification Results

Verified after the final edit on `http://localhost:3001/services` via TypeScript, production Next.js build, and headless Chrome CDP:

| Check | Result | Details |
| :--- | :--- | :--- |
| TypeScript (`npx tsc --noEmit`) | Passed | Exit code `0` |
| Production Build (`npm run build`) | Passed | Exit code `0` (25/25 routes built, `/services/digital-platforms` SSG) |
| Click Card Heading (`h3`) | Passed | Navigated to `/services/digital-platforms` |
| Click Description Text | Passed | Navigated to `/services/digital-platforms` |
| Click Empty Card Background | Passed | Navigated to `/services/digital-platforms` |
| Click `Explore` Badge | Passed | Navigated to `/services/digital-platforms` |
| Keyboard Focus + `Enter` Key | Passed | Focused `#works-wheel-0`, `Enter` navigated to `/services/digital-platforms` |
| Direct URL Navigation | Passed | `/services/digital-platforms` rendered cleanly |
| Nested Interactive Elements (`a a, a button, button a`) | Passed | `0` nested links/buttons |
| Console / Runtime Errors | Passed | `0` errors |

