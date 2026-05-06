import { useState } from "react";
import { Link } from "react-router-dom";

export default function Ejercicio3() {
  const [inputValue, setInputValue] = useState("");
  const [items, setItems] = useState([]);

  const handleAdd = () => {
    if (inputValue.trim() === "") return;

    setItems((prev) => [...prev, inputValue]);
    setInputValue("");
  };

  const handleDelete = (indexToDelete) => {
    setItems((prev) => prev.filter((_, index) => index !== indexToDelete));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <div>
      <h1>Ejercicio 3</h1>
      <h2>Lista dinámica</h2>

      <input
        type="text"
        placeholder="Escribe un ítem"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button onClick={handleAdd}>Agregar</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button
              style={{ margin: "5px", padding: "8px" }}
              onClick={() => handleDelete(index)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
