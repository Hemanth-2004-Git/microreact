# Senzai - React Conversion Tool

This is a full-stack React and API workspace built using a `pnpm` monorepo structure.

## Project Folder Structure

The project is divided into distinct packages (located in `lib/`) and applications (located in `artifacts/`) to separate concerns and allow sharing code across different apps:

### 📱 Applications (`artifacts/`)
These are the deployable parts of the project:
- **`artifacts/senzai`**: The React front-end application (Vite + React) that was converted from the original HTML/JS template. This is the main UI.
- **`artifacts/api-server`**: The Express backend server that provides the API.
- **`artifacts/mockup-sandbox`**: A sandbox environment for testing and developing mockups or UI components.

### 🧱 Libraries (`lib/`)
Shared libraries that power the applications:
- **`lib/api-client-react`**: Auto-generated React Query hooks to interact with the backend API.
- **`lib/api-spec`**: The OpenAPI (Swagger) specification defining the contract between the frontend and the backend.
- **`lib/api-zod`**: Auto-generated Zod schemas for validating API requests and responses.
- **`lib/db`**: The PostgreSQL database configuration and Drizzle ORM schema definitions.

### 🛠 Scripts (`scripts/`)
- Contains utility scripts used by `pnpm` to manage the workspace.

## How to Work in This Repository

1. **Frontend Development:** Navigate to `artifacts/senzai` to write React code and design components.
2. **Backend Development:** Navigate to `artifacts/api-server` to implement new routes.
3. **Database Changes:** Update `lib/db/src/schema.ts` if you need new database tables.
4. **API Changes:** Update the spec in `lib/api-spec` first, then run code generation so both the frontend (`api-client-react`) and backend (`api-zod`) are automatically updated.

## Run & Operate

- `pnpm --filter @workspace/senzai run dev` — run the React frontend (Vite)
- `pnpm --filter @workspace/api-server run dev` — run the API server (Express)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Stack

- **Monorepo:** pnpm workspaces, Node.js, TypeScript
- **Frontend:** React, Vite, Tailwind CSS, Framer Motion
- **API:** Express 5
- **DB:** PostgreSQL + Drizzle ORM
- **Validation:** Zod (`zod/v4`)
- **API codegen:** Orval (from OpenAPI spec)
