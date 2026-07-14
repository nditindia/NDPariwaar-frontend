import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../utils/apiClient";
import { AUTH_ENDPOINTS } from "../config/api";
import { jwtDecode } from "jwt-decode";

// ============================================================
//  MOCK MODE — set to true to run the app without any API
//  Use these test credentials:
//    Email:    test@samaj.com
//    Password: test123
//  Set to false when your .NET Core API is ready
// ============================================================
const MOCK_MODE = false;

const MOCK_USER = {
  id:         "mock-001",
  firstName:  "Ramesh",
  lastName:   "Sharma",
  email:      "test@samaj.com",
  phone:      "+91 9876543210",
  city:       "Jabalpur",
  profession: "Software Engineer",
  gotra:      "Kashyap",
  photoUrl:   "",
};

// const MOCK_CREDENTIALS = {
//   email:    "test@samaj.com",
//   password: "test123",
// };

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount: restore session
  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) { setLoading(false); return; }

  //   if (MOCK_MODE) {
  //     // Restore mock session from localStorage
  //     try {
  //       const saved = JSON.parse(localStorage.getItem("mockUser"));
  //       if (saved) setUser(saved);
  //     } catch (_) {}
  //     setLoading(false);
  //   } else {
  //     api.get(AUTH_ENDPOINTS.me)
  //       .then((r) => setUser(r.data))
  //       .catch(() => localStorage.removeItem("token"))
  //       .finally(() => setLoading(false));
  //   }
  // }, []);

useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    setLoading(false);
    return;
  }

  try {
    const decoded = jwtDecode(token);

    // Example fields from token:
    // decoded = { id, email, name, role, exp ... }

    setUser(decoded);
  } catch (err) {
    //console.log("Invalid token");

    localStorage.removeItem("token");
    setUser(null);
  } finally {
    setLoading(false);
  }
}, []);
  const login = async (email, password) => {
    if (MOCK_MODE) {
      await new Promise((r) => setTimeout(r, 600)); // simulate network delay
      if (
        email.toLowerCase() !== MOCK_CREDENTIALS.email ||
        password !== MOCK_CREDENTIALS.password
      ) {
        throw { response: { data: { message: "Invalid credentials. Use test@samaj.com / test123" } } };
      }
      localStorage.setItem("token", "mock-token-xyz");
      localStorage.setItem("mockUser", JSON.stringify(MOCK_USER));
      setUser(MOCK_USER);
      return { token: "mock-token-xyz", user: MOCK_USER };
    }
    const res = await api.post(AUTH_ENDPOINTS.login, { email, password });
    localStorage.setItem("token", res.data.token);
    setUser(res.data.token);
    return res.data;
  };

  const signup = async (payload) => {
    if (MOCK_MODE) {
      await new Promise((r) => setTimeout(r, 800));
      const newUser = { ...MOCK_USER, ...payload, id: "mock-" + Date.now() };
      localStorage.setItem("token", "mock-token-xyz");
      localStorage.setItem("mockUser", JSON.stringify(newUser));
      setUser(newUser);
      return { token: "mock-token-xyz", user: newUser };
    }
    const res = await api.post(AUTH_ENDPOINTS.signup, payload);
    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const logout = async () => {
    if (!MOCK_MODE) {
      try { await api.post(AUTH_ENDPOINTS.logout); } catch (_) {}
    }
    localStorage.removeItem("token");
    localStorage.removeItem("mockUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
