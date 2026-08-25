import { Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { ScrollToTop } from "./components/ScrollToTop";
import { About } from "./pages/About";
import { BonPlan } from "./pages/BonPlan";
import { Carriere } from "./pages/Carriere";
import { Contact } from "./pages/Contact";
import { Energies } from "./pages/Energies";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";

function App() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-navy-950">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/nos-energies" element={<Energies />} />
          <Route path="/bon-plan" element={<BonPlan />} />
          <Route path="/carriere" element={<Carriere />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
