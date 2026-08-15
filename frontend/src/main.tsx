/**
 * Application entry point
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CategoriesProvider } from "./context/CategoriesContext";
import App from "./App";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Failed to find the root element");

createRoot(rootElement).render(
  <StrictMode>
    <CategoriesProvider>
      <App />
    </CategoriesProvider>
  </StrictMode>,
);
