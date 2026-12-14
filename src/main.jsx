import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { DrawProvider } from "./context/DrawContext";
import router from "./router";

import "./styles/index.css";
import "./styles/variables.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DrawProvider>
      <RouterProvider router={router} />
    </DrawProvider>
  </StrictMode>,
);
