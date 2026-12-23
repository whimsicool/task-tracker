# Backlog — task-tracker

Take the top unchecked item. Tick it. Never rewrite the list mid-session.

- [ ] S · run the app, write 3 things missing vs the final app
- [ ] S · move `initialTasks` to `src/data.ts` and import it in `App.tsx`
- [ ] S · read `react.dev/learn/state-a-component-memory` 10 min, one note line
- [ ] M · move the task array into `useState<Task[]>(initialTasks)`, app looks identical
- [ ] M · add an input + Add button that only `console.log`s the typed text
- [ ] M · store the input text in `useState` and echo it under the form
- [ ] M · on Add, append `{ id: Date.now(), title, done: false }`, new row appears
- [ ] S · clear the input after Add
- [ ] S · ignore empty or whitespace-only titles
- [ ] M · add a checkbox per row, not wired to anything
- [ ] M · wire the checkbox to toggle `done`, keep the `done` class working
- [ ] M · add a Delete button per row that removes it by `id`
- [ ] S · read `react.dev/learn/you-might-not-need-an-effect` 10 min, one note line
- [ ] M · add All / Active / Done buttons that only `console.log` their name
- [ ] M · add a `filter` state and mark the active button
- [ ] M · render the filtered list from `tasks` + `filter`, no second state
- [ ] M · save `tasks` to `localStorage` whenever they change
- [ ] M · load from `localStorage` on first render, fall back to `initialTasks`
- [ ] S · reload twice and confirm the list survives
- [ ] S · run `npm run build` and fix the first error it prints
