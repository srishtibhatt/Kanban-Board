import { useState } from "react";
import Board from "./components/Board";
import useLocalStorage from "./hooks/useLocalStorage";
import { uid } from "./utils/helpers";

export default function App() {
  const [tasks, setTasks] = useLocalStorage("kanban.tasks.v1", []);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: uid("task_"),
      title: title.trim(),
      description: desc.trim(),
      status: "todo",
      createdAt: Date.now(),
    };
    setTasks([...tasks, newTask]);
    setTitle("");
    setDesc("");
  };

  const moveTask = (id, newStatus) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <main className="app">
      <header className="topbar">
        <h1>Dynamic Kanban Board</h1>
        <form className="task-form" onSubmit={addTask}>
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>
      </header>

      <Board tasks={tasks} moveTask={moveTask} deleteTask={deleteTask} />

      <footer className="footer">
        © {new Date().getFullYear()} Dynamic Kanban Board &mdash; Built with React. Tasks are saved in your browser.
      </footer>
    </main>
  );
}
