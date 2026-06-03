import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div
      style={{
        height: "100vh",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #0D0D0D 0%, #1B1B1B 35%, #3D0A0A 70%, #8B0000 100%)",
      }}
    >
      <Navbar />
      <Hero />
    </div>
  );
}

export default App;