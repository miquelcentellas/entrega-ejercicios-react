import { useState } from "react";
import { Link } from "react-router-dom";

function getRandomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

export default function Ejercicio1() {
  const [bgColor, setBgColor] = useState("black");

  return (
    <div
      style={{ backgroundColor: bgColor, minHeight: "100vh", padding: "20px" }}
    >
      <h1>Ejercicio 1</h1>
      <h2>Cambio de color de fondo</h2>

      <button onClick={() => setBgColor(getRandomRGB())}>
        Cambio de color
      </button>
    </div>
  );
}
