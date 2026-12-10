import { useState } from "react";
import { Outlet } from "react-router";
import { Navbar } from "./components/Navbar";
import { leerUsuario, cerrarSesion, type Usuario } from "./services/auth.service";

function App() {
  const [usuario, setUsuario] = useState<Usuario | null>(leerUsuario());

  function salir() {
    cerrarSesion();
    setUsuario(null);
  }

  return (
    <>
      <Navbar usuario={usuario} onSalir={salir} />
      <main className="container py-4">
        <Outlet context={{ usuario, setUsuario }} />
      </main>
      <footer className="bg-dark text-white text-center py-3 mt-5">© 2026 Academia Artes</footer>
    </>
  );
}

export default App;