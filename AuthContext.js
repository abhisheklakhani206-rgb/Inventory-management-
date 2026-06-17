import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem("demo_user");
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem("demo_user");
      }
    }
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem("demo_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("demo_user");
    }
  }, [user]);

  const login = ({ email, password }) => {
    const role = email === "admin@example.com" ? "admin" : "user";
    const demoUser = { id: "1", email, role, name: "Demo User" };
    setUser(demoUser);
    return demoUser;
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
