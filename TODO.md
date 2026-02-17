# Project TODO List

## Phase 1: Project Setup & Foundation (In Progress)

- [x] Initialize project with `package.json` and basic structure.
- [x] Define database schema in `schema.prisma`.
- [x] Define project scope and architecture in `Project DDD.md`.
- [x] Add testing libraries (`vitest`, `testing-library`).
- [x] Configure `vitest` with `vite.config.ts`.
- [x] Create initial React component (`App.tsx`) and test (`App.test.tsx`).
- [x] Set up basic Electron window (`electron/main.ts`).
- [x] Create `index.html` as the entry point for Electron.
- [x] Update `.gitignore` for Node, Vite, Electron, and Prisma.
- [x] Create a basic layout and navigation structure.
- [ ] **Next Step (Checkpoint):** Compile the `electron/main.ts` file to `dist-electron/main.js` using `tsc`. After that, try to run the application in development mode again.

## Phase 2: Customer Module

- [ ] Create UI for Customer list, add, and edit forms.
- [ ] Write unit tests for Customer UI components.
- [ ] Implement backend logic for Customer CRUD operations using Prisma.
- [ ] Write integration tests for Customer API endpoints.
- [ ] Write E2E tests for the complete Customer workflow.

## Phase 3: Pawn Brokerage Module

- [ ] Create UI for Pawn Loan creation and management.
- [ ] Implement interest calculation logic.
- [ ] Write unit tests for Pawn Brokerage UI components.
- [ ] Implement backend logic for Pawn Loan CRUD operations.
- [ ] Write integration tests for Pawn Brokerage API endpoints.
- [ ] Write E2E tests for the Pawn Brokerage workflow.

## Phase 4: Inventory Management Module

- [ ] Create UI for managing inventory items and stock.
- [ ] Write unit tests for Inventory UI components.
- [ ] Implement backend logic for Inventory CRUD operations.
- [ ] Write integration tests for Inventory API endpoints.
- [ ] Write E2E tests for the Inventory workflow.

## Phase 5: Schemes (Savings) Module

- [ ] Create UI for managing customer schemes.
- [ ] Write unit tests for Schemes UI components.
- [ ] Implement backend logic for Schemes CRUD operations.
- [ ] Write integration tests for Schemes API endpoints.
- [ ] Write E2E tests for the Schemes workflow.

## Phase 6: Billing & Taxation Module

- [ ] Create UI for generating invoices.
- [ ] Implement tax calculation logic.
- [ ] Write unit tests for Billing UI components.
- [ ] Implement backend logic for Invoice generation and management.
- [ ] Write integration tests for Billing API endpoints.
- [ ] Write E2E tests for the Billing workflow.
