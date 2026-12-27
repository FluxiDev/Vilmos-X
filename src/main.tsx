import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { WorkspacePage } from "./routes/app";
import { WelcomePage } from "./routes/index";
import { LoginPage } from "./routes/login";
import { RegisterPage } from "./routes/register";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/app" element={<WorkspacePage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
