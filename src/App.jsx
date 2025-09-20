import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Outlet } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import { Toaster } from 'react-hot-toast'; // ✅ Import Toaster

// --- Authentication Context ---
import { AuthProvider } from './context/AuthContext';

// --- Pages ---
import Home from "./pages/Home.jsx";
import Report from "./pages/Report.jsx";
import Admin from "./pages/Admin.jsx";
import NotFound from "./pages/NotFound.jsx";
import Resources from "./pages/Resources.jsx";
import Alerts from "./pages/Alerts.jsx";
import CreateAccount from './pages/createAcc.jsx';
import IssueTracker from './pages/IssueTracker.jsx';
import Profile from "./pages/Profile.jsx";
import IssueDetailPage from "./pages/IssueDetailPage.jsx";

// --- Components ---
import Navbar from "./components/Navbar.jsx";
import Login from "./components/Login.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function AppContent() {
  const location = useLocation();

  const showFooter = location.pathname === "/";
  const hideNavbar = ["/login", "/register"].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <main className="min-h-screen">
        <Routes>
          {/* --- Main Public Routes --- */}
          <Route index element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<CreateAccount />} />
          <Route path="/dashboard" element={<IssueTracker />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          
          {/* --- ✅ PROTECTED ROUTES FOR LOGGED-IN USERS --- */}
          {/* All routes nested inside here will require a user to be logged in */}
          <Route element={<ProtectedRoute />}>
            <Route path="/report" element={<Report />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/dashboard/issue/:issueId" element={<IssueDetailPage />} />
            
            {/* You can add more user-specific routes here in the future */}
          </Route>

          {/* --- ✅ PROTECTED ADMIN-ONLY ROUTE --- */}
          {/* This could be a separate ProtectedRoute with role checks in a real app */}
          {/* <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} /> */}
          <Route path="/admin" element={<Admin />} />


          {/* --- Fallback / 404 Route --- */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {showFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Toaster position="top-center" reverseOrder={false} /> {/* ✅ Add Toaster here */}
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;