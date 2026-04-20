import { useState } from "react";
import { Link } from "react-router-dom";

export default function Ejercicio5() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const parseNumbers = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      alert("Por favor, ingresa solo números.");
      return null;
    }

    return { n1, n2 };
  };

  const handleOperation = (op) => {
    const values = parseNumbers();
    if (!values) return;

    const { n1, n2 } = values;

    if (op === "divide" && n2 === 0) {
      alert("Error: No se puede dividir entre cero.");
      setResult("Error");
      return;
    }

    let res;

    switch (op) {
      case "sum":
        res = n1 + n2;
        break;
      case "sub":
        res = n1 - n2;
        break;
      case "mul":
        res = n1 * n2;
        break;
      case "divide":
        res = n1 / n2;
        break;
      default:
        return;
    }

    setResult(res);
  };

  const handleReset = () => {
    setNum1("");
    setNum2("");
    setResult(null);
  };

  return (
    <div>
      <h1>Ejercicio 5</h1>
      <h2>Calculadora sencilla</h2>

      <input
        type="text"
        placeholder="Primer número"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="text"
        placeholder="Segundo número"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div style={{ paddingTop: "10px" }}>
        <button onClick={() => handleOperation("sum")}>Sumar</button>
        <button onClick={() => handleOperation("sub")}>Restar</button>
        <button onClick={() => handleOperation("mul")}>Multiplicar</button>
        <button onClick={() => handleOperation("divide")}>Dividir</button>
      </div>

      <p>Resultado: {result ?? ""}</p>

      <button onClick={handleReset}>Resetear</button>
    </div>
  );
}
