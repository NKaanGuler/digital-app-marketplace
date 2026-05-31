import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ToastStack } from "./components/ToastStack";
import { AppProvider } from "./context/AppContext";
import "./index.css";
import "./styles/transitions.css";
import "./styles/icons.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AppProvider>
        <App />
        <ToastStack />
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
);
