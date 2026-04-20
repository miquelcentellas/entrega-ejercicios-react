import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Ejercicio9() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Cargar desde localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks"));
    if (stored) setTasks(stored);
  }, []);

  // Guardar en localStorage cada vez que cambian tareas
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (input.trim() === "") return;

    setTasks([...tasks, { text: input, completed: false }]);

    setInput("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };

  return (
    <div>
      <h1>Ejercicio 9</h1>
      <h2>Lista de Tareas con LocalStorage</h2>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(index)}
            />
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.text}
            </span>
          </li>
        ))}
      </ul>

      <input
        type="text"
        placeholder="Añade una nueva tarea..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTask()}
      />

      <button onClick={addTask}>Añadir Tarea</button>

      <button
        onClick={clearCompleted}
        style={{ display: "block", marginTop: "10px" }}
      >
        Eliminar completadas
      </button>
    </div>
  );
}
