import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import App from "./App";
import { Inicio } from "./pages/Inicio";
import { Registro } from "./pages/Registro";
import { NoEncontrado } from "./pages/NoEncontrado";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Inicio },
      { path: "registro", Component: Registro },
      { path: "*", Component: NoEncontrado },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);