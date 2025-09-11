import React from 'react';
import LoginCard from '../components/Login.jsx';
import FeaturesPanel from '../components/FeaturesPanel.jsx';
import Navbar from '../components/Navbar.jsx';

function Home() {
  return (
    <>
      {/* For this light theme, a standard Navbar with a white or light gray background will work well. */}
      <Navbar />

      {/* Main container with a light background and relative positioning for the shine effect. */}
      <main className="relative isolate overflow-hidden bg-gray-100">
        
        {/* --- Background Shine Effect --- */}
        {/* This is a decorative element that creates a soft, light orange glow. */}
        <div className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]" aria-hidden="true">
          <div
            className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ffae80] to-[#ffc107] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>

        {/* Main content area */}
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 lg:gap-16 min-h-[calc(100vh-80px)]">
            
            {/* Left side: Login Card */}
            {/* A light-themed or glassmorphism LoginCard would fit perfectly here. */}
            <div className="w-full md:w-2/5 lg:w-1/3 flex justify-center md:justify-end">
              <LoginCard />
            </div>

            {/* Right side: Features Panel */}
            {/* Ensure the text in FeaturesPanel is dark for readability on the light background. */}
            <div className="w-full md:w-3/5 lg:w-2/3">
              <FeaturesPanel />
            </div>

          </div>
        </div>
      </main>
    </>
  );
}

export default Home;

