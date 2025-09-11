import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// --- Icon Components (unchanged) ---
const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);
const EyeIcon = ({ onClick }) => (
    <svg onClick={onClick} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 cursor-pointer hover:text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);
const EyeOffIcon = ({ onClick }) => (
    <svg onClick={onClick} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 cursor-pointer hover:text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 1.274-4.057-5.064 7-9.542 7 .847 0 1.67.111 2.458.325M15 12a3 3 0 11-6 0 3 3 0 016 0zm6 0a9 9 0 01-9 9m-9-9a9 9 0 009 9" />
  </svg>
);


function Login() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    if (!userId || !password) {
      setError('User ID and Password are required.');
      return;
    }
    // TODO: Hook to API for authentication
    console.log('Logging in with:', { userId, password });
  };

  return (
    <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl shadow-sky-900/40 w-full max-w-md border border-slate-800">
      <h2 className="text-3xl font-bold text-white text-center mb-2">Welcome Back</h2>
      <p className="text-center text-gray-400 mb-8">Login to help improve your community.</p>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-md mb-6 text-sm" role="alert">
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleLogin} noValidate>
        <div className="relative mb-4">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
            <UserIcon />
          </span>
          <input
            type="text" id="userId" name="userId" value={userId} onChange={(e) => setUserId(e.target.value)}
            className="block w-full pl-12 pr-3 py-2.5 bg-gray-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent sm:text-sm transition"
            placeholder="Username or Email" required autoComplete="username"
          />
        </div>

        <div className="relative mb-4">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
            <LockIcon />
          </span>
          <input
            type={showPassword ? 'text' : 'password'} id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)}
            className="block w-full pl-12 pr-10 py-2.5 bg-gray-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent sm:text-sm transition"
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
            <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 bg-gray-700 border-slate-600 text-sky-500 focus:ring-sky-600 rounded" />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300">Remember me</label>
          </div>
          <Link to="/forgot-password" className="text-sm text-sky-400 hover:underline">
            Forgot password?
          </Link>
        </div>

        <div>
          <button type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-sky-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 ease-in-out"
            disabled={!userId || !password}
          >
            Sign In
          </button>
        </div>
      </form>

      <div className="my-8 flex items-center">
        <div className="flex-grow border-t border-slate-700"></div>
        <span className="flex-shrink mx-4 text-sm text-gray-400">Or continue with</span>
        <div className="flex-grow border-t border-slate-700"></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button type="button" className="flex items-center justify-center w-full py-2.5 border border-slate-700 rounded-lg shadow-sm bg-gray-800 text-sm font-medium text-gray-300 hover:bg-gray-700 transition">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /></svg>
          Google
        </button>
        {/* --- GitHub button is now replaced with Facebook button --- */}
        <button type="button" className="flex items-center justify-center w-full py-2.5 border border-slate-700 rounded-lg shadow-sm bg-gray-800 text-sm font-medium text-gray-300 hover:bg-gray-700 transition">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
          Facebook
        </button>
      </div>

      <p className="mt-8 text-center text-sm text-gray-400">
        Don't have an account?{' '}
        <Link to="/register" className="font-medium text-sky-400 hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}


export default Login;

