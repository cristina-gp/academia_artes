import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import App from "./App";
import { Inicio } from "./pages/Inicio";
import { Registro } from "./pages/Registro";
import { NoEncontrado } from "./pages/NoEncontrado";
import { Catalogo } from "./pages/Catalogo";
import { DetalleCurso } from "./pages/DetalleCurso";
import { Login } from "./pages/Login";
import { Admin } from "./pages/Admin";
import { MisCursos } from "./pages/MisCursos";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Inicio },
      { path: "registro", Component: Registro },
      { path: "cursos", Component: Catalogo },
      { path: "cursos/:id", Component: DetalleCurso },
      { path: "login", Component: Login },
      { path: "admin", Component: Admin },
      { path: "mis-cursos", Component: MisCursos },
      { path: "*", Component: NoEncontrado },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
