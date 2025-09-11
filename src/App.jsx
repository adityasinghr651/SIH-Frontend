import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// --- Pages ---
import Home from "./pages/Home.jsx";
import Report from "./pages/Report.jsx";
import Admin from "./pages/Admin.jsx";
import NotFound from "./pages/NotFound.jsx";
import Resources from "./pages/Resources.jsx";
import Alerts from "./pages/Alerts.jsx";
import HowItWorks from "./components/HowItWorks.jsx"; 

// --- Components ---
import Login from "./components/Login.jsx";
import Footer from "./components/Footer.jsx";
// Agar future me Navbar, Footer, Sidebar use karna ho to yahin import karna

function AppContent() {
  const location = useLocation();

  return (
    <>
      {/* Dark mode toggle */}
      {/* <div className="fixed top-4 right-4 z-50">
        <DarkModeToggle />
      </div> */}

      <main className="min-h-screen">
        <Routes>
          {/* --- Main Routes --- */}
          <Route index element={<Home />} />   {/* 👈 sirf "/" par render hoga */}
          <Route path="/report" element={<Report />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/works" element={<HowItWorks />} />

          {/* --- Fallback / 404 Route --- */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer sirf home page par dikhega */}
      {location.pathname === "/" && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
