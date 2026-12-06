import { Outlet } from "react-router";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <main className="container py-4">
        <Outlet />
      </main>
      <footer className="bg-dark text-white text-center py-3 mt-5">© 2026 Academia Artes</footer>
    </>
  );
}

export default App;