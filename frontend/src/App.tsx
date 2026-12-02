import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [mensaje, setMensaje] = useState("Conectando con la API…");

  useEffect(() => {
    async function comprobar() {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/salud`);
        setMensaje(data.mensaje);
      } catch (error) {
        console.error(error);
        setMensaje("No se pudo conectar con la API");
      }
    }
    comprobar();
  }, []);

  return (
    <main style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>Academia Artes</h1>
      <p>{mensaje}</p>
    </main>
  );
}

export default App;