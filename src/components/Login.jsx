import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

// --- Icon Components (no changes needed) ---
const GovEmblem = () => ( <div className="relative flex justify-center items-center mb-6"><div className="absolute h-24 w-24 bg-gradient-to-br from-blue-300 to-indigo-300 rounded-full opacity-30 animate-pulse"></div><svg className="h-20 w-20 text-blue-800 relative" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="emblemGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#3B82F6" /><stop offset="100%" stopColor="#1E40AF" /></linearGradient></defs><circle cx="12" cy="12" r="10" stroke="url(#emblemGradient)" strokeWidth="1.5"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="url(#emblemGradient)" fillOpacity="0.1"/><path d="M12 15a3 3 0 100-6 3 3 0 000 6z" stroke="#3B82F6" strokeWidth="1.5" /></svg></div> );
const UserIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> );
const LockIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg> );
const EyeIcon = ({ onClick }) => ( <svg onClick={onClick} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 cursor-pointer hover:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg> );
const EyeOffIcon = ({ onClick }) => ( <svg onClick={onClick} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 cursor-pointer hover:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 1.274 4.057 5.064 7 9.542 7 .847 0 1.67.111 2.458.325M15 12a3 3 0 11-6 0 3 3 0 016 0zm6 0a9 9 0 01-9 9m-9-9a9 9 0 009 9" /></svg> );
const SpinnerIcon = () => ( <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> );
const GoogleIcon = () => { /* ... same as before ... */ };
const AadhaarIcon = () => { /* ... same as before ... */ };


function Login() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Redirect to the home page ('/') by default after login
  const from = location.state?.from?.pathname || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    if (!userId || !password) {
      toast.error('User ID and Password are required.');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      if (userId.trim().toLowerCase().endsWith("@gmail.com") && password.trim() !== "") {
        login({ email: userId });
        toast.success('Login Successful! Redirecting...');
        
        setTimeout(() => navigate(from, { replace: true }), 1000);

      } else {
        throw new Error("Invalid credentials provided.");
      }
    } catch (error) {
      toast.error(error.message || "Login failed. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-white flex items-center justify-center p-4 font-sans">
      <motion.div 
        className="relative bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-200/80"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <GovEmblem />
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-2 tracking-wide">Digital India Portal</h2>
        <p className="text-center text-blue-800 mb-8 text-sm">Empowering a New India</p>

        <form onSubmit={handleLogin} noValidate>
          
          {/* ✅ ADDED BACK: User ID Input Field */}
          <div className="relative mb-4 group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <UserIcon />
            </span>
            <input
              type="text" id="userId" name="userId" value={userId} onChange={(e) => setUserId(e.target.value)}
              className="block w-full pl-12 pr-3 py-3 bg-gray-100/50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm transition duration-300"
              placeholder="Enter your registered Email ID" required autoComplete="username"
            />
          </div>

          {/* ✅ ADDED BACK: Password Input Field */}
          <div className="relative mb-4 group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <LockIcon />
            </span>
            <input
              type={showPassword ? 'text' : 'password'} id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="block w-full pl-12 pr-10 py-3 bg-gray-100/50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm transition duration-300"
              placeholder="Password" required autoComplete="current-password"
            />
            <span className="absolute inset-y-0 right-0 flex items-center pr-3.5">
              {showPassword ? (
                <EyeOffIcon onClick={() => setShowPassword(false)} />
              ) : (
                <EyeIcon onClick={() => setShowPassword(true)} />
              )}
            </span>
          </div>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 bg-gray-200 border-gray-300 text-blue-600 focus:ring-blue-500 rounded" />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">Remember me</label>
            </div>
            <Link to="/forgot-password" className="text-sm text-blue-600 hover:underline">Forgot password?</Link>
          </div>
          
          <motion.button type="submit"
            className="w-full text-white font-semibold py-3 px-4 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
            disabled={isLoading}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? <SpinnerIcon /> : 'Secure Sign In'}
          </motion.button>
        </form>

        {/* --- Social Login Section --- */}
        <div className="my-8 flex items-center">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="flex-shrink mx-4 text-xs font-semibold text-gray-500 uppercase">Or Continue With</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <motion.button className="flex items-center justify-center gap-3 w-full bg-white text-gray-700 font-semibold py-2.5 px-4 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors" whileTap={{ scale: 0.95 }}>
            <GoogleIcon /> Sign in with Google
          </motion.button>
          <motion.button className="flex items-center justify-center gap-3 w-full bg-white text-gray-700 font-semibold py-2.5 px-4 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors" whileTap={{ scale: 0.95 }}>
            <AadhaarIcon /> Sign in with Aadhaar
          </motion.button>
        </div>

        <p className="mt-8 text-center text-sm text-gray-600">
          First time user?{' '}
          <Link to="/register" className="font-medium text-blue-600 hover:underline">
            Create an Account
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Login;