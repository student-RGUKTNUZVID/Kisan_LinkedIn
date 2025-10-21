// src/context/AuthContext.js
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    // Check auth status on app load
    const checkAuthStatus = () => {
      const storedAuth = localStorage.getItem("isAuthenticated");
      const storedRole = localStorage.getItem("userRole");

      if (storedAuth === "true") {
        setIsAuthenticated(true);
        if (storedRole) {
          setUserRole(storedRole);
        }
      }

      setLoading(false);
    };

    checkAuthStatus();
  }, []);

  const login = (role = "user") => {
    setIsAuthenticated(true);
    setUserRole(role);
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userRole", role);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    localStorage.removeItem("otpVerified");
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        loading,
        userRole,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
