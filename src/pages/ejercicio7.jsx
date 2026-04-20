import { useState } from "react";
import { Link } from "react-router-dom";

export default function Ejercicio7() {
  const [length, setLength] = useState(12);
  const [password, setPassword] = useState("");

  const caracteres =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_.,+";

  const generatePassword = () => {
    let newPassword = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * caracteres.length);
      newPassword += caracteres[randomIndex];
    }

    setPassword(newPassword);
  };

  return (
    <div>
      <h1>Ejercicio 7</h1>
      <h2>Generador de Contraseñas Aleatorias</h2>

      <label>Longitud de la contraseña:</label>
      <input
        type="number"
        value={length}
        min={4}
        max={24}
        onChange={(e) => setLength(Number(e.target.value))}
      />

      <div>
        <label>Contraseña generada:</label>
        <input type="text" value={password} readOnly />
      </div>

      <div style={{ paddingTop: "10px" }}>
        <button onClick={generatePassword}>Generar</button>
      </div>
    </div>
  );
}
