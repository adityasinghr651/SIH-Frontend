import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

// TODO: Replace with your actual logo from /src/assets/logo.svg
// import logo from '../assets/logo.svg';

// Placeholder Logo Component
const Logo = () => (
  <svg height="40" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M256 64L448 256L256 448L64 256L256 64Z" stroke="currentColor" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M336 256L256 176L176 256L256 336L336 256Z" fill="currentColor" />
  </svg>
);


function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinkClasses = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      isActive
        ? 'bg-gray-900 text-white'
        : 'text-gray-700 hover:bg-gray-700 hover:text-white'
    }`;

  const mobileNavLinkClasses = ({ isActive }) =>
    `block px-3 py-2 rounded-md text-base font-medium ${
      isActive
        ? 'bg-gray-900 text-white'
        : 'text-gray-700 hover:bg-gray-700 hover:text-white'
    }`;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 text-gray-800" aria-label="Civic Portal Home">
              {/* <img className="h-8 w-auto" src={logo} alt="Logo" /> */}
              <Logo />
              <span className="font-bold text-xl">Civic Portal</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={navLinkClasses}>Home</NavLink>
              <NavLink to="/report" className={navLinkClasses}>Report Issue</NavLink>
              <NavLink to="/alerts" className={navLinkClasses}>Alerts</NavLink>
              <NavLink to="/resources" className={navLinkClasses}>Resources</NavLink>
              <NavLink to="/how-it-works" className={navLinkClasses}>How it Works</NavLink>
              <NavLink to="/admin" className={navLinkClasses}>Admin</NavLink>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
             <button
                type="button"
                aria-label="Toggle accessibility mode"
                className="p-2 rounded-full text-gray-600 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800"
              >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
               </svg>
            </button>
             <Link
                to="/login"
                className="bg-blue-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Login
              </Link>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              type="button"
              className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" className={mobileNavLinkClasses}>Home</NavLink>
            <NavLink to="/report" className={mobileNavLinkClasses}>Report Issue</NavLink>
            <NavLink to="/alerts" className={mobileNavLinkClasses}>Alerts</NavLink>
            <NavLink to="/resources" className={mobileNavLinkClasses}>Resources</NavLink>
            <NavLink to="/how-it-works" className={mobileNavLinkClasses}>How it Works</NavLink>
            <NavLink to="/admin" className={mobileNavLinkClasses}>Admin</NavLink>

          </div>
          <div className="pt-4 pb-3 border-t border-gray-700">
             <div className="flex items-center px-5">
                <Link
                    to="/login"
                    className="flex-1 bg-blue-600 text-white text-center block px-3 py-2 rounded-md text-base font-medium hover:bg-blue-700"
                >
                    Login
                </Link>
                <button
                    type="button"
                    aria-label="Toggle accessibility mode"
                    className="ml-4 p-2 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                </button>
             </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
