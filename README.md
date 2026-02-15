# Task Board

A frontend Task Board application with static login, drag-and-drop columns, and localStorage persistence. Built with **React** and **Tailwind CSS**.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173).

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

5. **Run tests**
   ```bash
   npm test
   ```

## Login (static)

- **Email:** `intern@demo.com`
- **Password:** `intern123`

Invalid credentials show an error message. "Remember me" stores the email in `localStorage` so it is pre-filled on next visit; otherwise the session is kept in `sessionStorage` only. Logout clears auth and redirects to the login page. All board routes are protected and redirect to login when not authenticated.

## Task Board

- **Columns:** Todo, Doing, Done (fixed).
- **Task fields:** Title (required), Description, Priority, Due Date, Tags, CreatedAt.
- Create, edit, and delete tasks via the UI.
- Drag and drop tasks between columns.
- Search by title and filter by priority.
- Tasks are sorted by due date (empty due dates last).
- Board state is persisted in `localStorage` and survives refresh. "Reset Board" clears all tasks and activity after confirmation.

## Activity log

The latest actions are shown at the bottom: task created, edited, moved, and deleted (with optional details such as column change).

## Tech and UI (React + Tailwind)

- **React 18** with hooks; **React Router** for `/login` and `/` (board).
- **Tailwind CSS** for layout and styling: utility classes for spacing, colors, borders, focus rings, and responsive behavior.
- **State:** Auth state in `AuthContext` (login/logout, stored email/remember). Board state in `BoardProvider` with a reducer (add/update/move/delete tasks, activities, reset). Initial state is loaded from `localStorage`; every change is saved back.
- **Reusable components:** `TaskForm` (create/edit with validation), `TaskCard`, `BoardColumn`, `ActivityLog`, `ResetBoard`, `ProtectedRoute`.
- **Drag and drop:** `@dnd-kit` for sortable cards and droppable columns so tasks can be moved across Todo / Doing / Done.
- **Form validation:** Title required in `TaskForm`; invalid login shows an error message.
- **Storage:** `src/lib/storage.js` handles load/save/clear for board and auth; missing or invalid data falls back to safe defaults.

## Project structure

```
src/
  main.jsx           # Entry, Router, AuthProvider
  App.jsx            # Routes, ProtectedRoute, BoardProvider
  index.css           # Tailwind imports
  constants.js        # COLUMNS, PRIORITIES
  lib/
    storage.js       # localStorage helpers (board, auth)
  contexts/
    AuthContext.jsx  # Login state, remember me
    BoardContext.jsx # Tasks, activities, CRUD, reset
  pages/
    Login.jsx        # Login form, error, remember me
    Board.jsx        # Columns, search, filter, sort, modals
  components/
    ProtectedRoute.jsx
    TaskForm.jsx
    TaskCard.jsx
    BoardColumn.jsx
    ActivityLog.jsx
    ResetBoard.jsx
  test/
    setup.js
  *.test.jsx / *.test.js  # Vitest tests
```

## Deployment

After `npm run build`, deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages, etc.). No backend required; auth and data are client-side only.
