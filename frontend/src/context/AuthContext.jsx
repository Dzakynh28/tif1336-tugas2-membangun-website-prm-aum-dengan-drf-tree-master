import { createContext, useEffect, useState } from "react";

import { authService } from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [sessionError, setSessionError] = useState(null);

  // Memeriksa sesi saat website dibuka
  useEffect(() => {
    let active = true;

    async function initializeAuth() {
      try {
        const valid = await authService.checkSession();

        if (active) {
          setIsAuthenticated(valid);

          if (valid) {
            setUser({
              username: sessionStorage.getItem("smk_username") || "Pengurus",
            });
          }
        }
      } catch (error) {
        if (active) {
          setIsAuthenticated(false);
          setSessionError(error);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    function handleExpired() {
      sessionStorage.removeItem("smk_username");

      setIsAuthenticated(false);
      setUser(null);
    }

    window.addEventListener("auth:expired", handleExpired);

    initializeAuth();

    return () => {
      active = false;

      window.removeEventListener("auth:expired", handleExpired);
    };
  }, []);

  // Login pengurus
  async function login(username, password) {
    setSessionError(null);

    const userData = await authService.login(username, password);

    sessionStorage.setItem("smk_username", userData.username);

    setUser(userData);
    setIsAuthenticated(true);

    return userData;
  }

  // Logout pengurus
  function logout() {
    authService.logout();

    sessionStorage.removeItem("smk_username");

    setUser(null);
    setIsAuthenticated(false);
    setSessionError(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        sessionError,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
