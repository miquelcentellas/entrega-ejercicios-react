import { useState } from "react";
import { Link } from "react-router-dom";

export default function Ejercicio8() {
  const [text, setText] = useState("");

  const charCount = text.replace(/\s/g, "").length;

  const wordCount =
    text.trim() === "" ? 0 : text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div>
      <h1>Ejercicio 8</h1>
      <h2>Contador de palabras y caracteres</h2>

      <textarea
        rows="10"
        cols="50"
        placeholder="Escribe o pega tu texto aquí..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
      />

      <p>
        Palabras actuales: <span>{wordCount}</span>
      </p>

      <p>
        Caracteres actuales (sin espacios): <span>{charCount}</span>
      </p>
    </div>
  );
}
