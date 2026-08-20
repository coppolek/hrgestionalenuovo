import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

declare global {
  interface Window { __PC_APP_READY__?: boolean }
}

const rootEl = document.getElementById("root")!;
ReactDOM.createRoot(rootEl).render(<App />);

/* Segnala al watchdog (index.html) che l'app è montata e rimuovi la schermata di avvio */
window.__PC_APP_READY__ = true;
requestAnimationFrame(() => {
  const boot = document.getElementById("pc-boot");
  if (boot) boot.remove();
});
