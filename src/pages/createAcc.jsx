import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// --- Animated SVG Emblem (Updated for Light Theme) ---
const GovEmblem = () => (
    <div className="relative flex justify-center items-center mb-6">
        <div className="absolute h-24 w-24 bg-gradient-to-br from-blue-300 to-indigo-300 rounded-full opacity-30 animate-pulse"></div>
        <svg className="h-20 w-20 text-blue-800 relative" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="emblemGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#1E40AF" />
                </linearGradient>
            </defs>
            <circle cx="12" cy="12" r="10" stroke="url(#emblemGradient)" strokeWidth="1.5"/>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="url(#emblemGradient)" fillOpacity="0.1"/>
            <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" stroke="#3B82F6" strokeWidth="1.5" />
        </svg>
    </div>
);

// --- Icon Components (Styled for Light Theme) ---
const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);
const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

function CreateAccount() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    if (!fullName || !email || !password || !confirmPassword) {
      setError('All fields are required.');
      return;
    }
    if (!email.trim().endsWith("@gmail.com")) {
      setError('Email ID must be a valid @gmail.com address.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    console.log('Registration successful for:', { fullName, email });
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-white flex items-center justify-center p-4 font-sans">
      
      <div className="relative bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-200/80">
        
        <GovEmblem />

        <h2 className="text-3xl font-bold text-gray-900 text-center mb-2 tracking-wide">Citizen Registration</h2>
        <p className="text-center text-blue-800 mb-8 text-sm">Join the Digital India Initiative</p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 p-3 rounded-md mb-6 text-sm text-center" role="alert">
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleRegister} noValidate>
          {/* Full Name */}
          <div className="relative mb-4 group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none"><UserIcon /></span>
            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)}
              className="block w-full pl-12 pr-3 py-3 bg-gray-100/50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm transition"
              placeholder="Full Name (as per Aadhaar)" required />
          </div>

          {/* Email ID */}
          <div className="relative mb-4 group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none"><MailIcon /></span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="block w-full pl-12 pr-3 py-3 bg-gray-100/50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm transition"
              placeholder="Email ID (e.g., user@gmail.com)" required />
          </div>

          {/* Password */}
          <div className="relative mb-4 group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none"><LockIcon /></span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="block w-full pl-12 pr-3 py-3 bg-gray-100/50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm transition"
              placeholder="Create Password" required />
          </div>

          {/* Confirm Password */}
          <div className="relative mb-6 group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none"><LockIcon /></span>
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
              className="block w-full pl-12 pr-3 py-3 bg-gray-100/50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm transition"
              placeholder="Confirm Password" required />
          </div>

          <div>
            <button type="submit"
              className="w-full text-white font-semibold py-3 px-4 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
            >
              Register Account
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-blue-600 hover:underline">
            Sign In Here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default CreateAccount;

