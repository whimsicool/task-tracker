import { useState } from "react";
import type { Task } from "./types";
import { TaskItem } from "./components/TaskItem";

import "./App.css";

const initialTasks: Task[] = [
  //Task[] is array of tasks
  { id: 1, title: "Learn useState", done: false },
  { id: 2, title: "Add first task form", done: false },
  { id: 3, title: "Read React docs 15 min", done: true },
];

function App() {
  const [daftarTugas, setDaftarTugas] = useState<Task[]>(initialTasks); //state holds the task array
  const [input, setInput] = useState("");

  function handleAdd(e: React.FormEvent) {
    e.preventDefault(); //stops page reload on submit
    const title = input.trim();
    if (!title) return; //blocks empty tasks

    const newTask: Task = {
      id: Date.now(), //quick unique id
      title,
      done: false,
    };

    setDaftarTugas([...daftarTugas, newTask]); //creates new array
    setInput("");
  }

  function handleToggle(id: number) {
    setDaftarTugas(
      daftarTugas.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  function handleDelete(id: number) {
    setDaftarTugas(daftarTugas.filter((t) => t.id !== id));
  }

  return (
    <main className="page">
      <h1>Task Tracker</h1>
      <p>Total tasks: {daftarTugas.length}</p>
      <form className="form" onSubmit={handleAdd}>
        <input
          className="input"
          value={input}
          onChange={(e) => setInput(e.target.value)} //input is controlled
          placeholder="New task…"
        />
        <button className="btn" type="submit">
          Add
        </button>
      </form>

      <ul className="list">
        {daftarTugas.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          /> //imported from src/components/TaskItem.tsx
        ))}
      </ul>
    </main>
  );
}

//{task.id} => React needs a stable key per row. Use `id`, never array index for task
// ? is for conditional class, done tasks look diff later

export default App; //will be rendered on main.tsx
