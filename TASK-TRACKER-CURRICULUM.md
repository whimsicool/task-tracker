# Task Tracker Full Guide — React + TypeScript (Vite)

A brutally detailed, step-by-step curriculum. Same method as the BuildWithAngga Laravel + Inertia + React tutorial: what you build, why it matters, exact commands, exact files, how to verify, what to do when stuck.

Read this file when your mind feels hazy. Do not rawdog the code. Follow the current Part only.

---

## 0. What You Build

**Task Tracker** — a single-page web app to add, complete, delete, filter, and save tasks.

Final features:

1. Show a task list (components, props, TypeScript type)
2. Add a task (form, `useState`, events)
3. Complete and delete a task (lists, keys, conditional render)
4. Filter tasks: All / Active / Done (derived state)
5. Save tasks in the browser ( `useEffect` + `localStorage` )
6. Polish, check, and build (empty state, count, CSS, `npm run build` )

Final result:

- One input + Add button.
- List of tasks with checkbox and Delete button.
- Filter buttons.
- Counter: `X of Y done`.
- Tasks stay after reload.
- No backend. No database. Data lives in the browser only.

Tech stack in this repo:

- React 19 + TypeScript
- Vite 8 (dev server + build)
- Plain CSS (`src/index.css`, `src/App.css`)
- ESLint (already in template)

---

## 1. How To Use This Guide Every Day (Anti-Haze System)

Do this every session. It takes 5 minutes. It prevents the "where was I" problem.

### 1.1 Reopen ritual (always do this first)

Run these 3 commands in order:

```bash
cd /home/nabila/Documents/Projects/task-tracker
git status
npm run dev
```

Then open:

- App: `http://localhost:5173`
- Editor: this folder
- This guide: `TASK-TRACKER-CURRICULUM.md`

Answer these 3 questions out loud or in a scratch note:

1. Which Part am I on? (Part 0–6 below)
2. Which file did I touch last?
3. What did I see last? (screenshot, error text, or "it worked")

If you cannot answer, do not code. Read the Recap of the last finished Part first.

### 1.2 Curriculum map (6 short sessions)

Work one Part per day. Stop at the Verify step. Do not jump ahead.

| Day | Part | Time | You finish when |
|-----|------|------|-----------------|
| 1 | Part 0: Clean scaffold | 25 min | Default Vite page is gone. You see "Task Tracker" |
| 2 | Part 1: Show task list | 30 min | 3 hard-coded tasks render from an array |
| 3 | Part 2: Add task form | 35 min | You can type and add a task with Enter or button |
| 4 | Part 3: Complete + delete | 35 min | Checkbox toggles style. Delete removes the row |
| 5 | Part 4: Filter | 30 min | All / Active / Done buttons change the list |
| 6 | Part 5–6: Save + polish + build | 40 min | Reload keeps tasks. `npm run build` passes |

If you have only 15 minutes: do the Verify step of the current Part again. Do not start a new Part.

### 1.3 Rules from your past decision

You can rename these (your code):

- Component names, file names under `src/components/`
- `Task` / `Todo`, variable names, CSS class names
- This guide file

You cannot rename these (tool files):

- `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`
- `src/main.tsx`, `src/`
- `useState`, `StrictMode`

If you rename a CSS class, rename it in both `.tsx` and `.css`. Use search.

### 1.4 Silly notes (one per concept)

After each Part, write one note in your own words. Use this format:

```text
What I thought:
What it really is:
How I checked:
```

Example:

```text
What I thought: POOL = 50 posts
What it really is: POOL = 600 users, loadtest001..600
How I checked: read floweb/k6/e4-login.js lines 1-20 + README
```

Keep notes short. They are your future starter docs.

---

## 2. Prerequisites

Software (already OK on your machine, verified 11 Oct 2026):

- Node v22.22.0
- npm 10.9.4
- VS Code or any editor
- Browser (Chrome or Firefox)
- Terminal

Knowledge needed:

- Basic JavaScript: variables, arrays, functions, `map`
- Basic TypeScript: you learn it here in Part 1
- Basic terminal: `cd`, `npm run dev`

You do not need: Redux, Router, backend, database.

---

## 3. Part 0 — Clean the Scaffold

### 3.1 Goal

Remove the default Vite demo. Show an empty Task Tracker shell. Confirm hot reload works.

### 3.2 Why

The template ships with demo code (`count`, logos, docs links). If you keep it, you will confuse demo state with your task state. Delete it now.

### 3.3 Current folder (your real state)

```text
task-tracker/
├── index.html
├── package.json
├── vite.config.ts
├── src/
│   ├── main.tsx      <- entry, do not rename
│   ├── App.tsx       <- you edit this
│   ├── App.css       <- you replace this
│   ├── index.css     <- you simplify this
│   └── assets/
```

`src/main.tsx` loads `src/App.tsx`. `src/App.tsx` is your page. That is all you need to know today.

### 3.4 Steps (type by hand, do not copy-paste whole files blindly)

**Step 1 — Start the dev server:**

```bash
cd /home/nabila/Documents/Projects/task-tracker
npm run dev
```

Expected output (port may differ):

```text
VITE ready in XXX ms
Local: http://localhost:5173/
```

Keep this terminal open. Open `http://localhost:5173` in your browser.

**Step 2 — Replace `src/App.tsx` with this minimal shell:**

```tsx
function App() {
  return (
    <main className="page">
      <h1>Task Tracker</h1>
      <p>Part 0: shell works.</p>
    </main>
  )
}

export default App
```

Delete all other imports, images, and `useState` for now. Yes, delete `hero.png`, `react.svg` imports. Keep the files on disk, just remove the imports.

**Step 3 — Replace `src/App.css` with this:**

```css
.page {
  max-width: 560px;
  margin: 40px auto;
  padding: 0 16px;
  font-family: system-ui, sans-serif;
}

h1 {
  font-size: 28px;
  margin-bottom: 8px;
}
```

**Step 4 — Simplify `src/index.css` to this (delete the Vite demo styles):**

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #f6f6f4;
  color: #222;
}
```

Save all files.

### 3.5 Verify

1. Browser shows `Task Tracker` + `Part 0: shell works.` No logos. No counter.
2. Edit the `<h1>` text, save, browser updates without manual refresh. That is Hot Reload (HMR).
3. Terminal shows no red errors.

### 3.6 If stuck

- `Port 5173 in use` → close the old terminal or run `npm run dev -- --port 5174`.
- Page is blank → open DevTools (F12) → Console → read the first red line. Most common: leftover import of `./assets/hero.png`.
- `Failed to resolve import` → you still import a deleted file. Remove that import line.

### 3.7 Recap

- `main.tsx` renders `App.tsx`. You edit `App.tsx`.
- HMR updates the browser on save when `npm run dev` runs.
- Silly note idea: `What is HMR?`

Do not continue until Verify passes.

---

## 4. Part 1 — Show a Task List (Type, Props, List)

### 4.1 Goal

Show 3 hard-coded tasks on screen using an array + `map`.

You learn: TypeScript `interface`, array of objects, `map`, `key`.

### 4.2 Why this matters

Every later feature (add, toggle, filter, save) operates on the same shape. If the shape is wrong now, all later code breaks. Define the shape once.

Shape:

```ts
Task = { id: number, title: string, done: boolean }
```

### 4.3 Steps

**Step 1 — Create `src/types.ts`:**

```ts
export interface Task {
  id: number
  title: string
  done: boolean
}
```

Rules:

- `interface` describes the shape of an object.
- `export` lets other files import it.
- File name is yours. `types.ts` is fine. Do not name it `package.json`.

**Step 2 — Edit `src/App.tsx` to render a static list:**

```tsx
import type { Task } from './types'

const initialTasks: Task[] = [
  { id: 1, title: 'Learn useState', done: false },
  { id: 2, title: 'Add first task form', done: false },
  { id: 3, title: 'Read React docs 15 min', done: true },
]

function App() {
  return (
    <main className="page">
      <h1>Task Tracker</h1>
      <ul className="list">
        {initialTasks.map((task) => (
          <li key={task.id} className={task.done ? 'item done' : 'item'}>
            <span>{task.title}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
```

Type each line. Pay attention to:

- `Task[]` means "array of Task".
- `key={task.id}` — React needs a stable key per row. Use `id`, never array index for tasks.
- `task.done ? 'item done' : 'item'` — conditional class. Done tasks look different later.

**Step 3 — Add list styles to `src/App.css` (append):**

```css
.list {
  list-style: none;
  padding: 0;
  margin: 16px 0;
  display: grid;
  gap: 8px;
}

.item {
  background: #fff;
  border: 1px solid #e5e5e0;
  border-radius: 8px;
  padding: 10px 12px;
}

.item.done span {
  text-decoration: line-through;
  color: #888;
}
```

### 4.4 Verify

1. Browser shows 3 rows. Third row is crossed out.
2. Open DevTools → Elements → each `<li>` has content. No console errors.
3. Change one title in `initialTasks`, save, browser updates.

### 4.5 If stuck

- `Cannot find module './types'` → file must be `src/types.ts` (lowercase t), same folder as `App.tsx`.
- `Property 'done' does not exist` → you misspelled a field. Check `types.ts` vs object.
- List shows nothing → you forgot `return` or forgot `{initialTasks.map(...)}` braces.

### 4.6 Recap

- Type defines shape. Array holds data. `map` renders rows. `key` identifies rows.
- Silly note idea: `Why key={task.id} and not index?`

---

## 5. Part 2 — Add a Task (Form, useState, Events)

### 5.1 Goal

Type text in an input, press Add (or Enter), see a new task at the top of the list.

You learn: `useState`, controlled input, `onChange`, `onSubmit`, immutable update with spread.

### 5.2 Why

React does not read the input directly like vanilla JS `getElementById`. React stores the input text in state. The input shows what state holds. This is called a controlled input.

Two states in this Part:

- `tasks` — array of Task (starts as `initialTasks`)
- `input` — string (starts as `''`)

### 5.3 Steps

**Step 1 — Edit `src/App.tsx` to add state + form:**

```tsx
import { useState } from 'react'
import type { Task } from './types'

const initialTasks: Task[] = [
  { id: 1, title: 'Learn useState', done: false },
  { id: 2, title: 'Add first task form', done: false },
  { id: 3, title: 'Read React docs 15 min', done: true },
]

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [input, setInput] = useState('')

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    const title = input.trim()
    if (!title) return

    const newTask: Task = {
      id: Date.now(),
      title,
      done: false,
    }

    setTasks([newTask, ...tasks])
    setInput('')
  }

  return (
    <main className="page">
      <h1>Task Tracker</h1>

      <form className="form" onSubmit={handleAdd}>
        <input
          className="input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="New task…"
        />
        <button className="btn" type="submit">
          Add
        </button>
      </form>

      <ul className="list">
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? 'item done' : 'item'}>
            <span>{task.title}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
```

Read each new line before you save:

- `useState<Task[]>(initialTasks)` — state holds the task array.
- `value={input}` + `onChange` — input is controlled.
- `e.preventDefault()` — stops page reload on submit.
- `input.trim()` + early `return` — blocks empty tasks.
- `[newTask, ...tasks]` — creates a new array. Never `tasks.push`.
- `Date.now()` — quick unique id for learning. Good enough here.

**Step 2 — Add form styles to `src/App.css`:**

```css
.form {
  display: flex;
  gap: 8px;
  margin: 16px 0;
}

.input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #d8d8d3;
  border-radius: 8px;
  font-size: 16px;
}

.btn {
  padding: 10px 16px;
  border: 0;
  border-radius: 8px;
  background: #222;
  color: #fff;
  cursor: pointer;
}

.btn:hover {
  background: #444;
}
```

**Step 3 (optional but recommended) — Extract `src/components/TaskForm.tsx`:**

Do this only after the above works. Create folder + file:

```bash
mkdir -p src/components
```

`src/components/TaskForm.tsx`:

```tsx
type Props = {
  input: string
  onInputChange: (value: string) => void
  onAdd: (e: React.FormEvent) => void
}

export function TaskForm({ input, onInputChange, onAdd }: Props) {
  return (
    <form className="form" onSubmit={onAdd}>
      <input
        className="input"
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        placeholder="New task…"
      />
      <button className="btn" type="submit">
        Add
      </button>
    </form>
  )
}
```

Then `App.tsx` uses `<TaskForm input={input} onInputChange={setInput} onAdd={handleAdd} />` instead of inline `<form>`. If this confuses you, skip extraction today. Keep the inline form. Come back tomorrow.

### 5.4 Verify

1. Type `Test buy milk`, press Enter. New row appears on top.
2. Try to add empty text (only spaces). Nothing happens. Correct.
3. Refresh the page. New task disappears. Correct for now (save comes in Part 5).
4. Run `npx tsc --noEmit` in a second terminal. No errors.

### 5.5 If stuck

- Page reloads on Add → you forgot `e.preventDefault()`.
- Input does not clear → you forgot `setInput('')`.
- Input does not type → you forgot `onChange` or `value` is fixed.
- `tasks.push is not a function` or UI does not update → you mutated state. Use `setTasks([newTask, ...tasks])`.

### 5.6 Recap

- State holds truth. Input mirrors state. Submit creates a new array.
- Silly note ideas: `Controlled input`, `Why spread and not push?`

---

## 6. Part 3 — Complete and Delete (Immutable Update, Keys)

### 6.1 Goal

Each row gets a checkbox and a Delete button. Checkbox toggles done style. Delete removes the row.

You learn: `map` for update, `filter` for delete, passing functions as props.

### 6.2 Why

You never edit a task object directly. You create a new array where one item is changed (toggle) or removed (delete). React re-renders from the new array. This is the immutable update pattern.

### 6.3 Steps

**Step 1 — Add two functions in `App.tsx` (inside `App`, next to `handleAdd`):**

```tsx
function handleToggle(id: number) {
  setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
}

function handleDelete(id: number) {
  setTasks(tasks.filter((t) => t.id !== id))
}
```

Read them slowly:

- `map` returns a new array of same length. One item flips `done`.
- `{ ...t, done: !t.done }` copies the task, then overwrites `done`.
- `filter` returns a new shorter array without the deleted id.

**Step 2 — Update the list JSX to use them:**

```tsx
<ul className="list">
  {tasks.map((task) => (
    <li key={task.id} className={task.done ? 'item done' : 'item'}>
      <label className="row">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => handleToggle(task.id)}
        />
        <span>{task.title}</span>
      </label>
      <button
        className="danger"
        type="button"
        onClick={() => handleDelete(task.id)}
      >
        Delete
      </button>
    </li>
  ))}
</ul>
```

**Step 3 — Add row styles to `src/App.css`:**

```css
.item {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.danger {
  border: 1px solid #e5b4b4;
  background: #fff;
  color: #b3261e;
  border-radius: 8px;
  padding: 6px 10px;
  cursor: pointer;
}
```

**Step 4 (do after it works) — Extract `src/components/TaskItem.tsx`:**

```tsx
import type { Task } from '../types'

type Props = {
  task: Task
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <li className={task.done ? 'item done' : 'item'}>
      <label className="row">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <span>{task.title}</span>
      </label>
      <button
        className="danger"
        type="button"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </li>
  )
}
```

Then in `App.tsx`:

```tsx
import { TaskItem } from './components/TaskItem'
// ...
{tasks.map((task) => (
  <TaskItem
    key={task.id}
    task={task}
    onToggle={handleToggle}
    onDelete={handleDelete}
  />
))}
```

Note: `key` stays on `<TaskItem>`, not inside it. `key` is special. You cannot read it as a prop.

### 6.4 Verify

1. Click a checkbox. Text gets line-through. Click again. Style removes.
2. Click Delete. Row disappears. Other rows stay.
3. Add 2 tasks, toggle one, delete one. No console errors.

### 6.5 If stuck

- Checkbox does not change → you used `defaultChecked` or forgot `checked={task.done}`.
- All rows toggle → you passed `task.done` without `id`, or compared wrong field.
- Delete removes wrong row → `key` is wrong. Must be `key={task.id}`.

### 6.6 Recap

- Toggle = `map` + spread. Delete = `filter`. Both return new arrays.
- Silly note ideas: `map vs filter`, `Why key must be stable?`

---

## 7. Part 4 — Filter: All / Active / Done (Derived State)

### 7.1 Goal

Three buttons filter the visible list without deleting data.

You learn: derived state (compute from state, do not store duplicate state).

### 7.2 Why

Do not create `filteredTasks` as `useState`. It will go out of sync. Keep one truth (`tasks`) + one filter string (`filter`). Compute the visible list on every render.

### 7.3 Steps

**Step 1 — Add filter type + state in `App.tsx`:**

```tsx
type Filter = 'all' | 'active' | 'done'

// inside App, next to other useState:
const [filter, setFilter] = useState<Filter>('all')

const visibleTasks =
  filter === 'active'
    ? tasks.filter((t) => !t.done)
    : filter === 'done'
      ? tasks.filter((t) => t.done)
      : tasks

const doneCount = tasks.filter((t) => t.done).length
```

**Step 2 — Add filter buttons + counter above the list:**

```tsx
<div className="toolbar">
  <div className="filters">
    <button
      type="button"
      className={filter === 'all' ? 'chip on' : 'chip'}
      onClick={() => setFilter('all')}
    >
      All
    </button>
    <button
      type="button"
      className={filter === 'active' ? 'chip on' : 'chip'}
      onClick={() => setFilter('active')}
    >
      Active
    </button>
    <button
      type="button"
      className={filter === 'done' ? 'chip on' : 'chip'}
      onClick={() => setFilter('done')}
    >
      Done
    </button>
  </div>
  <p className="count">
    {doneCount} of {tasks.length} done
  </p>
</div>
```

**Step 3 — Render `visibleTasks`, not `tasks`:**

Change:

```tsx
{tasks.map((task) => (
```

To:

```tsx
{visibleTasks.map((task) => (
```

If you extracted `TaskItem`, keep it, just map over `visibleTasks`.

**Step 4 — Add toolbar styles:**

```css
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 12px 0;
}

.filters {
  display: flex;
  gap: 6px;
}

.chip {
  border: 1px solid #d8d8d3;
  background: #fff;
  border-radius: 999px;
  padding: 6px 12px;
  cursor: pointer;
}

.chip.on {
  background: #222;
  color: #fff;
  border-color: #222;
}

.count {
  margin: 0;
  color: #666;
  font-size: 14px;
}
```

### 7.4 Verify

1. Click Active → done tasks hide. Click Done → only done show. Click All → all show.
2. Add a task while on Done filter. Counter updates. List may stay empty if new task is not done. That is correct.
3. Toggle a task while filtered. It jumps to the correct filter on next click. Correct.

### 7.5 If stuck

- Filter buttons do nothing → you still map over `tasks` instead of `visibleTasks`.
- Counter is wrong → you counted `visibleTasks`, not `tasks`. Counter must use `tasks`.
- Type error on `setFilter('foo')` → `Filter` allows only 3 strings. Good. That is TypeScript protecting you.

### 7.6 Recap

- Store minimal state. Derive the rest.
- Silly note idea: `Derived state vs duplicate state`

---

## 8. Part 5 — Save Tasks (useEffect + localStorage)

### 8.1 Goal

Tasks survive page reload.

You learn: `useEffect`, `localStorage`, lazy `useState` init, JSON parse/stringify.

### 8.2 Why

`useState` resets on reload. `localStorage` is a small key-value store in the browser. You load once at start, save on every change. Two directions, two code blocks.

### 8.3 Steps

**Step 1 — Load once (replace the `tasks` useState line):**

```tsx
const [tasks, setTasks] = useState<Task[]>(() => {
  try {
    const raw = localStorage.getItem('tasks')
    if (!raw) return initialTasks
    const parsed = JSON.parse(raw) as Task[]
    if (!Array.isArray(parsed)) return initialTasks
    return parsed
  } catch {
    return initialTasks
  }
})
```

This function runs only once (lazy init). It reads `tasks` key. If nothing saved, it uses `initialTasks`. `try/catch` protects against corrupt data.

**Step 2 — Save on every change (add after all `useState` lines):**

```tsx
import { useEffect, useState } from 'react'
// ...
useEffect(() => {
  localStorage.setItem('tasks', JSON.stringify(tasks))
}, [tasks])
```

Read it as: "After render, if `tasks` changed, save it." The `[tasks]` array is the dependency list. No dependency = runs every render. Empty `[]` = runs once. `[tasks]` = runs when tasks change.

**Step 3 — Verify manually:**

1. Add 2 tasks, toggle 1.
2. Reload the page. Same tasks appear. Same toggle state.
3. DevTools → Application → Local Storage → `http://localhost:5173` → key `tasks` → value is JSON array.

### 8.4 If stuck

- Data does not persist → you forgot the `useEffect` or dependency is `[]` instead of `[tasks]`.
- App crashes on load with `Unexpected token` → old corrupt data. DevTools → Local Storage → delete `tasks` key → reload.
- `localStorage is not defined` during build → you called it outside component or outside `useState`/`useEffect`. Keep it inside.

### 8.5 Recap

- Load in `useState` init. Save in `useEffect` with `[tasks]`.
- Silly note ideas: `useEffect dependency array`, `Why JSON.stringify?`

---

## 9. Part 6 — Polish, Check, Build

### 9.1 Goal

Empty state, clear-done button, lint + build pass. This is your portfolio-ready checkpoint.

### 9.2 Steps

**Step 1 — Empty state (in `App.tsx`, replace the `<ul>` block):**

```tsx
{tasks.length === 0 ? (
  <p className="empty">No tasks yet. Add your first task above.</p>
) : visibleTasks.length === 0 ? (
  <p className="empty">No tasks match this filter.</p>
) : (
  <ul className="list">
    {visibleTasks.map((task) => (
      <TaskItem
        key={task.id}
        task={task}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    ))}
  </ul>
)}
```

If you did not extract `TaskItem`, keep inline `<li>` inside the last branch.

**Step 2 — Clear completed button (add next to counter or below list):**

```tsx
function handleClearDone() {
  setTasks(tasks.filter((t) => !t.done))
}
// JSX:
{tasks.some((t) => t.done) && (
  <button className="plain" type="button" onClick={handleClearDone}>
    Clear completed
  </button>
)}
```

Style:

```css
.empty {
  background: #fff;
  border: 1px dashed #ccc;
  border-radius: 8px;
  padding: 16px;
  text-align: center;
  color: #666;
}

.plain {
  background: none;
  border: 0;
  color: #666;
  text-decoration: underline;
  cursor: pointer;
  padding: 8px 0;
}
```

**Step 3 — Run checks (second terminal, dev server keeps running):**

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Expected:

- `npm run lint` → no errors (warnings OK, read them).
- `npx tsc --noEmit` → no output = pass.
- `npm run build` → `dist/` created, `built in XXX ms`.

Preview the build:

```bash
npm run preview
```

Open the shown URL. App works without dev server. Stop with Ctrl+C, then restart `npm run dev` for daily work.

### 9.3 Verify (final demo)

1. Add 3 tasks. Complete 1. Filter Done shows 1. Counter says `1 of 3 done`.
2. Reload. Same state.
3. Clear completed. Only active remain.
4. Delete all. Empty state shows.
5. `npm run build` passes.

### 9.4 Recap

You now used: components, props, `useState`, events, conditional render, lists/keys, derived state, `useEffect` + `localStorage`, TS `Task` type, basic CSS, lint + build.

Silly note idea: `What does npm run build actually do?` (Answer: type-check + bundle to `dist/` for deploy.)

---

## 10. Troubleshooting (Common Errors)

| Symptom | First check | Fix |
|---------|-------------|-----|
| Blank page | F12 Console first red line | Remove stale import, check `App.tsx` syntax |
| `Cannot find module` | File name case | `types.ts` vs `Types.ts`, `./types` path |
| Input will not type | `value` without `onChange` | Add `onChange={(e) => setInput(e.target.value)}` |
| Add reloads page | Missing prevent | Add `e.preventDefault()` in submit |
| UI does not update | Mutated state with `push` | Use `setTasks([...])`, `map`, `filter` |
| Wrong row deletes | Wrong `key` | Use `key={task.id}`, never index |
| Filter does nothing | Mapped wrong array | Map over `visibleTasks` |
| Save does not work | Wrong deps | `useEffect(..., [tasks])`, not `[]` |
| Corrupt save crash | Old localStorage | Delete `tasks` key in DevTools |
| Port in use | Old dev server | Kill old terminal or use `--port 5174` |

Logs-first habit (from your old thread, still valid):

1. Terminal (Vite errors)
2. Browser red text (render crash)
3. F12 Console (runtime errors)

Fix in that order.

---

## 11. What Next

After Part 6 works:

- Commit: `git add -A && git commit -m "Task tracker: add/filter/persist"`
- Reuse this repo as your starter template for the next idea (dashboard, blog reader).
- Optional stretch (only after build passes): edit task title, due date field, dark mode. One at a time. One silly note each.

If you feel hazy on reopen: do Section 1.1 again. Do not start new features hazy. Verify first, then code.

---

## Appendix: Final File Map (target, names are yours to choose)

```text
src/
├── App.tsx                 <- state + handlers + layout
├── types.ts                <- Task interface + Filter type
├── main.tsx                <- untouched
├── index.css               <- body + reset
├── App.css                 <- page, form, list, toolbar
└── components/
    ├── TaskForm.tsx        <- optional extract in Part 2
    └── TaskItem.tsx        <- optional extract in Part 3
```

You asked to keep your own names. If you name them differently, keep this map updated. Search (Ctrl+Shift+F) when you rename a class or prop.
