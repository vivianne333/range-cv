import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./ui/App";
import EconTutorMobile from "./ui/EconTutor";

const isEconTutor = typeof window !== "undefined" && window.location.hash.includes("econ");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {isEconTutor ? <EconTutorMobile /> : <App />}
  </StrictMode>
);
