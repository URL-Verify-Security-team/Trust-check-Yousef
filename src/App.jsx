import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DesignPreview from "./pages/DesignPreview";

// the pages that exist in this small project
const links = [
  { to: "/", text: "Design preview" }
];

function App() {
  return (
    <div className="app">
      <Navbar links={links} />

      <main className="main">
        <Routes>
          <Route path="/" element={<DesignPreview />} />
          <Route path="*" element={<DesignPreview />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
