import { useState } from "react";
import { Link } from "react-router-dom";

export default function Ejercicio4() {
  const [query, setQuery] = useState("");

  const items = ["Manzana", "Banana", "Cereza", "Uva", "Higo", "Kiwi", "Mango"];

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <h1>Ejercicio 4</h1>
      <h2>Filtro de búsqueda en Tiempo Real</h2>

      <input
        type="text"
        placeholder="Busca un ítem"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={() => setQuery("")}>Limpiar</button>

      <ul>
        {filteredItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
