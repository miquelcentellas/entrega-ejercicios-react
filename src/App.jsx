import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { ejercicios } from "./data/ejercicios";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex", height: "100vh" }}>
        {/* SIDEBAR */}
        <aside
          style={{
            fontSize: "14px",
            width: "270px",
            background: "#111827",
            color: "white",
            padding: "20px",
          }}
        >
          <h2 style={{ marginBottom: "20px" }}>Mis ejercicios</h2>

          {ejercicios.map((e) => (
            <div key={e.id} style={{ marginBottom: "5px" }}>
              <NavLink
                to={e.path}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                {e.label}
              </NavLink>
            </div>
          ))}
        </aside>

        {/* CONTENIDO */}
        <main
          style={{
            flex: 1,
            padding: "30px",
            overflow: "auto",
          }}
        >
          <Routes>
            <Route path="/" element={<h2>Selecciona un ejercicio</h2>} />

            {ejercicios.map((e) => (
              <Route key={e.id} path={e.path} element={<e.component />} />
            ))}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
