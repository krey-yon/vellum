# Vellum

Vellum is a private, local first visual canvas for notes, task lists, and loose ideas. Notes stay in this browser's local storage.

## Get started

Requirements: Node.js 20 or newer and pnpm.

```sh
pnpm install
pnpm dev
```

Vite prints a local URL when the development server is ready. Use `pnpm build` to create a production bundle and `pnpm preview` to serve it locally.

## Using the canvas

- Add notes and task lists from the toolbar.
- Drag the canvas to pan and use the controls or wheel to zoom.
- Select multiple cards to move, recolor, or remove them together.
- Switch between light and dark themes; your notes and preferences are saved in this browser.
- Use the guided tour from the toolbar to learn the gestures.

Vellum is a browser app; there is no account or server sync in this version. Clearing this browser's site data removes locally saved notes.

## Project commands

```sh
pnpm dev       # start the local development server
pnpm typecheck # check TypeScript
pnpm build     # typecheck and build for production
pnpm preview   # serve the production build locally
```

