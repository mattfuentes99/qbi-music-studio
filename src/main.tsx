import { createRoot } from "react-dom/client";
import MusicStudio from "./pages/MusicStudio";
import "./index.css";

createRoot(document.getElementById("root")!).render(<MusicStudio />);

// The page is rendered after load, so an address like /#services needs a nudge.
const id = decodeURIComponent(window.location.hash.slice(1));
if (id) {
  setTimeout(() => {
    const target = document.getElementById(id);
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  }, 120);
}
