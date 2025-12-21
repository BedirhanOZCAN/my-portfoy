import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// DÜZELTME BURADA: index.css artık styles klasöründe
import "./styles/index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
