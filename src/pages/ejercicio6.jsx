import { useState, useRef } from "react";
import { Link } from "react-router-dom";

export default function Ejercicio6() {
  const [time, setTime] = useState(0); // en segundos (float)
  const intervalRef = useRef(null);

  const start = () => {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setTime((t) => +(t + 0.1).toFixed(1));
    }, 100);
  };

  const pause = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const reset = () => {
    pause();
    setTime(0);
  };

  // convertir segundos a mm:ss.d
  const formatTime = (t) => {
    const minutes = Math.floor(t / 60);
    const seconds = Math.floor(t % 60);
    const dec = Math.floor((t % 1) * 10);

    return {
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
      dec: dec,
    };
  };

  const { minutes, seconds, dec } = formatTime(time);

  return (
    <div>
      <h1>Ejercicio 6</h1>

      <h2>
        {minutes}:{seconds}.{dec}
      </h2>

      <button onClick={start}>Iniciar</button>
      <button onClick={pause}>Pausar</button>
      <button onClick={reset}>Resetear</button>
    </div>
  );
}
