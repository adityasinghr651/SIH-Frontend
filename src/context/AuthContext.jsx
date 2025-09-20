import React, { createContext, useState, useContext } from 'react';

// 1. Create the context
const AuthContext = createContext(null);

// 2. Create the provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Initially, no user is logged in

  // In a real app, this would involve an API call to your backend
  const login = (userData) => {
    // For this example, we'll just set the user object
    const mockUserData = { email: userData.email, name: 'John Doe' };
    setUser(mockUserData);
    // You might also store a token in localStorage here
  };

  const logout = () => {
    setUser(null);
    // Also clear any tokens from localStorage
  };

  // The value that will be supplied to all consuming components
  const value = { user, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Create a custom hook for easy access to the context
export const useAuth = () => {
  return useContext(AuthContext);
};