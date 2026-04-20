import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Ejercicio2() {
  const [contador, setContador] = useState(0);
  const [mostrar, setMostrar] = useState(0);

  useEffect(() => {
    const handleClick = () => {
      setContador((prev) => prev + 1);
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  const handleButtonClick = (e) => {
    e.stopPropagation(); // evita que este click sume al contador global
    setMostrar(contador);
  };

  const handleReset = (e) => {
    e.stopPropagation(); // evita sumar click del botón
    setContador(0);
    setMostrar(0);
  };

  return (
    <div>
      <h1>Ejercicio 2</h1>
      <h2>Contador de clicks</h2>
      <p>
        Clicks contados: <span>{mostrar}</span>
      </p>
      <button onClick={handleButtonClick}>Contar clicks</button>

      <button onClick={handleReset}>Resetear clicks</button>
    </div>
  );
}
