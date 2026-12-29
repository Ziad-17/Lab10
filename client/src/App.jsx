import { useEffect, useState } from "react";
import { api } from "./api";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Loading tasks…");

  async function load() {
    try {
      setTodos(await api());
      setStatus("");
    } catch {
      setStatus("Can’t reach the server. Check that the backend is running.");
    }
  }
  useEffect(() => { load(); }, []);

  async function run(action) {
    try {
      await action();
      await load();
    } catch {
      setStatus("That change wasn’t saved. Try again.");
    }
  }

  function add(e) {
    e.preventDefault();
    if (!title.trim()) return;
    run(async () => {
      await api("", "POST", { title });
      setTitle("");
    });
  }

  return (
    <main>
      <h1>Lab to-dos</h1>
      <form onSubmit={add}>
        <input value={title} onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?" aria-label="New task" />
        <button>Add task</button>
      </form>
      {status && <p role="status">{status}</p>}
      {!status && todos.length === 0 && <p>No tasks yet. Add your first one above.</p>}
      <ul>
        {todos.map((t) => (
          <li key={t._id}>
            <label className={t.done ? "done" : ""}>
              <input type="checkbox" checked={t.done}
                onChange={() => run(() => api(`/${t._id}`, "PATCH", { done: !t.done }))} />
              <span>{t.title}</span>
            </label>
            <button className="quiet" onClick={() => run(() => api(`/${t._id}`, "DELETE"))}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
