import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Using the central Auth Context

// A more stylized, modern logo component with a blue theme
const Logo = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#3B82F6', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#1E40AF', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="url(#logoGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 7L12 12L22 7" stroke="url(#logoGradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 22V12" stroke="url(#logoGradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17 4.5L7 9.5" stroke="url(#logoGradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);


function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth(); // Get user and logout from context
  const navigate = useNavigate();

  // Styling for active/inactive desktop links
  const navLinkClasses = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
      isActive
        ? 'bg-black text-white' 
        : 'text-black hover:bg-blue-800 hover:text-white'
    }`;

  // Styling for active/inactive mobile links
  const mobileNavLinkClasses = ({ isActive }) =>
    `block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 ${
      isActive
        ? 'bg-black text-white'
        : 'text-gray-200 hover:bg-blue-800 hover:text-white'
    }`;

  const handleLogout = () => {
    logout();
    navigate('/login'); // Redirect to login page after logout
    setIsMobileMenuOpen(false);
  };
  
  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false); // Close mobile menu when a link is clicked
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo and Site Title */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2" aria-label="Civic Portal Home">
              <Logo />
              <span className="font-bold text-2xl tracking-wider text-black">Civic Portal</span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={navLinkClasses}>Home</NavLink>
              <NavLink to="/report" className={navLinkClasses}>Report Issue</NavLink>
              <NavLink to="/dashboard" className={navLinkClasses}>Live Dashboard</NavLink>
              <NavLink to="/alerts" className={navLinkClasses}>Alerts</NavLink>
              <NavLink to="/resources" className={navLinkClasses}>Resources</NavLink>
              {user && ( // Show Admin link only if logged in
                <NavLink to="/admin" className={navLinkClasses}>Admin</NavLink>
              )}
            </div>
          </div>
          
          {/* DYNAMIC User Section for Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <NavLink to="/profile" className={navLinkClasses}>My Profile</NavLink>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-5 py-2 rounded-full text-sm font-semibold hover:from-blue-700 hover:to-blue-900 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-900 hover:text-black hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-black transition-all"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m4 6h-16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`md:hidden transform transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-screen' : 'max-h-0'} opacity-100 overflow-hidden`}
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/80 backdrop-blur-md rounded-b-lg">
          <NavLink to="/" className={mobileNavLinkClasses} onClick={handleMobileLinkClick}>Home</NavLink>
          <NavLink to="/report" className={mobileNavLinkClasses} onClick={handleMobileLinkClick}>Report Issue</NavLink>
          <NavLink to="/dashboard" className={mobileNavLinkClasses} onClick={handleMobileLinkClick}>Live Dashboard</NavLink>
          <NavLink to="/alerts" className={mobileNavLinkClasses} onClick={handleMobileLinkClick}>Alerts</NavLink>
          <NavLink to="/resources" className={mobileNavLinkClasses} onClick={handleMobileLinkClick}>Resources</NavLink>
          {user && ( // Show Admin link only if logged in on mobile
            <NavLink to="/admin" className={mobileNavLinkClasses} onClick={handleMobileLinkClick}>Admin</NavLink>
          )}

          {/* DYNAMIC User Section for Mobile */}
          <div className="pt-4 pb-2 border-t border-gray-700/50">
            {user ? (
              <div className="space-y-3">
                <NavLink to="/profile" className={mobileNavLinkClasses} onClick={handleMobileLinkClick}>My Profile</NavLink>
                <button
                  onClick={handleLogout}
                  className="w-full text-center block bg-red-600 text-white px-5 py-2 rounded-full text-base font-semibold hover:bg-red-700 transition-all duration-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={handleMobileLinkClick}
                className="w-full text-center block bg-gradient-to-r from-blue-600 to-blue-800 text-white px-5 py-2 rounded-full text-base font-semibold hover:from-blue-700 hover:to-blue-900 transition-all duration-300"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;