import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Journals from "./pages/Journals";
import Books from "./pages/Books";
import Conference from "./pages/Conference";
import Proceeding from "./pages/Proceeding";
import Contact from "./pages/Contact";
import Career from "./pages/Career";
import Rights from "./pages/Rights";
import ForAuthors from "./pages/ForAuthors";
import NotFound from "./pages/NotFound";
import useHashScroll from "./hooks/useHashScroll";
import useScrollToTop from "./hooks/useScrollToTop";
import BackToTop from "./components/BackToTop";
import { proceedings } from "./data/proceedings";
import ProceedingDetail from "./components/ProceedingDetail";
function AppContent() {
  useScrollToTop();
  useHashScroll();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/journals" element={<Journals />} />
        <Route path="/books" element={<Books />} />
        <Route path="/conference" element={<Conference />} />
        <Route path="/proceeding" element={<Proceeding />} />
        {proceedings.map(({ to, title, papers }) => (
          <Route
            key={to}
            path={to}
            element={<ProceedingDetail title={title} papers={papers} />}
          />
        ))}
        <Route path="/contact" element={<Contact />} />
        <Route path="/career" element={<Career />} />
        <Route path="/rights" element={<Rights />} />
        <Route path="/for-authors" element={<ForAuthors />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
