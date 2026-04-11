import React, { useEffect } from "react";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth";
import ProtectedRoute   from "./components/ProtectedRoute";
import Navbar           from "./components/Navbar";
import LoginPage        from "./pages/LoginPage";
import SignupPage        from "./pages/SignupPage";
import HomePage         from "./pages/HomePage";
import DirectoryPage    from "./pages/DirectoryPage";
import MahasabhaPage    from "./pages/MahasabhaPage";
import ProfilePage      from "./pages/ProfilePage";

export default function App() {
 
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public routes */}
          <Route path="/login"  element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected routes */}
          <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
          <Route path="/directory"  element={<ProtectedRoute><DirectoryPage /></ProtectedRoute>} />
          <Route path="/mahasabha"  element={<ProtectedRoute><MahasabhaPage /></ProtectedRoute>} />
          <Route path="/profile"    element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
