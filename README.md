# Constellations of Belonging — AST310

An interactive night sky where each group member's reflection is a constellation.
Click a constellation to fly to it, then click its stars to read the reflection one section at a time.

**Controls:** click or Tab + Enter to select · `→` / `←` step through stars · `Esc` goes back.
After a constellation's last star, `→` flies to the next constellation in the registry; after the last one it returns to the whole sky.

## Install and run

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev          # local development server
npm run build        # production build in dist/
npm run preview      # serve the production build
npm run check        # type-check + 70-line limit check
```

Everything runs locally with no internet connection, backend or external API.

## Architecture

```
src/
├── app/            App: connects state to the sky and the on-screen controls
├── components/     Presentation only
│   ├── sky/            NightSky, SkyViewport (the SVG), Starfield
│   ├── constellation/  Generic renderer: lines, label, overlay, hit area
│   ├── star/           Star and its glow
│   ├── reading/        ReadingPanel and ReadingControls
│   ├── navigation/     BackButton, ProgressIndicator
│   └── hud/            Opening title, constellation header
├── features/       Application and animation logic
│   ├── camera/         The one camera system: config, pure math, framing, useCamera
│   ├── exploration/    Pure reducer for overview → constellation → star
│   └── starfield/      Seeded background-star generation
├── data/           Content and configuration only
│   ├── constellationRegistry.ts
│   └── constellations/<name>/  definition.ts, geometry.ts, content.ts
├── hooks/          Reusable hooks (media queries, keyboard)
├── types/ utils/ constants/ styles/ assets/
```

Key ideas:

- **One world-coordinate system.** The sky is 1600 × 900 world units (`constants/world.ts`). Constellations are placed in world units and their stars use local offsets from that point. The camera only changes the SVG `viewBox`, so resizing and zooming never break alignment.
- **One camera.** `getCameraTarget` turns the exploration state into a target `{ x, y, zoom }`. `useCamera` animates the `viewBox` toward it with `requestAnimationFrame`, writing straight to the DOM so React never re-renders mid-animation. New targets interrupt smoothly, so rapid clicks are safe.
- **One pure reducer.** `explorationReducer` ignores actions that don't apply to the current view, so state can't become invalid.
- **One generic renderer.** Every constellation is drawn by `Constellation.tsx` from its data. Hover, focus and dimming are CSS states.
- **Validation.** `assertValidConstellations` checks star ids, connections, reading order and content when the app starts. Errors name the constellation and the broken reference.

## Create a new constellation

1. Copy `src/data/constellations/the-kite/` (a template that isn't shown in the sky) to a new folder, e.g. `the-river/`.
2. **`geometry.ts`**: list the stars, with coordinates relative to the constellation's centre (y grows downward; ±150 is a good size). `size` and `brightness` are optional.
   ```ts
   stars: [{ id: 'source', x: -90, y: -40 }, { id: 'delta', x: 80, y: 60, size: 1.2 }],
   connections: [['source', 'delta']],   // lines between star ids
   ```
3. **`content.ts`**: add a `title` and `text` for **every** star id. Separate paragraphs with a blank line (`\n\n`).
4. **`definition.ts`**: set `id`, `title`, `author`, `topic`, `description`, `position` (world units, inside 1600 × 900), `readingOrder` (every star id, once, in reading order), and an optional `accentColor`.
5. Register it in `src/data/constellationRegistry.ts`:
   ```ts
   export const constellations = assertValidConstellations([treeOfBelonging, theHourglass, theRiver]);
   ```
   The order of this list is the presentation order used by the next arrow.

That's all. You don't need to change any camera, rendering or navigation code. Space constellations at least ~350 units apart, and keep them away from the title at the bottom of the screen.

## Add an illustration (optional)

1. Save an SVG or PNG in `src/assets/illustrations/`. An SVG whose `viewBox` uses the same local coordinates as your stars is easiest to align. See `tree-of-belonging.svg`.
2. Import it in `definition.ts` and describe where it sits in local coordinates:
   ```ts
   import riverArt from '../../../assets/illustrations/the-river.svg';
   illustration: { src: riverArt, x: -150, y: -160, width: 300, height: 310, opacity: 0.4 },
   ```

The illustration fades in only when the constellation is focused, and it never captures clicks.

## The 70-line rule

Every hand-written file in `src/` and `scripts/` must be 70 lines or fewer. `npm run check:lines` (`scripts/check-line-limit.mjs`) enforces this. Static assets in `src/assets/` are exempt.

---

The Tree of Belonging is an original symbolic representation created for this project. It is not a reproduction of a traditional Indigenous constellation.
