import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Make sure path is correct

const ProtectedRoute = () => {
  const { user, loading } = useAuth(); // Assuming your context provides a loading state
  const location = useLocation();

  // Show a loading indicator while auth state is being determined
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div>Loading...</div>
      </div>
    );
  }

  // If there's no user, redirect to login and remember where they were going
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If the user is logged in, render the child route content
  return <Outlet />;
};

export default ProtectedRoute;