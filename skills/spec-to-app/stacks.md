# Stack templates

These are the concrete `package.json` shapes for each default. Copy, swap names, ship.

## Vite + React 19 + TS + Tailwind v4

```json
{
  "name": "<name>",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19",
    "react-dom": "^19",
    "tailwindcss": "^4",
    "@tailwindcss/vite": "^4"
  },
  "devDependencies": {
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@vitejs/plugin-react": "^6",
    "eslint": "^10",
    "eslint-plugin-react-hooks": "^7",
    "typescript": "^6",
    "typescript-eslint": "^8",
    "vite": "^8"
  }
}
```

`vite.config.ts`:
```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({ plugins: [react(), tailwindcss()] });
```

`src/index.css`:
```css
@import "tailwindcss";
```

## Hono on Cloudflare Workers

```json
{
  "name": "<name>",
  "scripts": {
    "dev": "wrangler dev",
    "deploy": "wrangler deploy",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": { "hono": "^4" },
  "devDependencies": {
    "@cloudflare/workers-types": "latest",
    "typescript": "^6",
    "wrangler": "^4"
  }
}
```

`src/index.ts`:
```ts
import { Hono } from "hono";

const app = new Hono();
app.get("/", (c) => c.text("ok"));
app.get("/health", (c) => c.json({ status: "ok", ts: Date.now() }));

export default app;
```

## Next.js 15 App Router

Use `pnpm create next-app@latest` interactively if absolutely needed, but prefer hand-writing for speed. Minimum viable structure:

```
app/
  layout.tsx
  page.tsx
  globals.css
package.json
next.config.ts
tsconfig.json
```

## TypeScript CLI

```json
{
  "name": "<name>",
  "type": "module",
  "bin": { "<name>": "./dist/index.js" },
  "scripts": {
    "dev": "tsx src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  },
  "dependencies": { "commander": "^12" },
  "devDependencies": { "tsx": "^4", "typescript": "^6", "@types/node": "^24" }
}
```

`src/index.ts`:
```ts
#!/usr/bin/env node
import { Command } from "commander";

const program = new Command();
program.name("<name>").description("<one-liner>").version("0.0.1");

program
  .command("hello")
  .argument("<name>", "name to greet")
  .action((name) => console.log(`hi ${name}`));

program.parse();
```

## Persistence wrappers

### typed localStorage

```ts
export function storage<T>(key: string, fallback: T) {
  return {
    get(): T {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
      catch { return fallback; }
    },
    set(v: T) { localStorage.setItem(key, JSON.stringify(v)); },
    clear() { localStorage.removeItem(key); },
  };
}
```

### Drizzle + SQLite (Node)

```ts
import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
const sqlite = new Database("data.db");
export const db = drizzle(sqlite);
```
