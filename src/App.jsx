import React, { useEffect } from "react";
// import SuperAdminPage from "./pages/SuperAdminPage";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import HomePage from "./pages/HomePage";
import DirectoryPage from "./pages/DirectoryPage";
import MahasabhaPage from "./pages/MahasabhaPage";
import ProfilePage from "./pages/ProfilePage";
import FindJobs from "./pages/FindJobs";
import Matrimonial from "./pages/Matrimonial";
import ForgotPassword from "./pages/ForgotPage";
import ResetPassword from "./pages/ResetPassword";
import ContactUs from "./pages/ContactUs";

export default function App() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Public home page */}
          <Route path="/" element={<HomePage />} />
          <Route path="/mahasabha" element={<MahasabhaPage />} />

          {/* Protected routes */}
          <Route path="/directory" element={<ProtectedRoute><DirectoryPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/findjobs" element={<ProtectedRoute><FindJobs /></ProtectedRoute>} />
          <Route path="/matrimonial" element={<ProtectedRoute><Matrimonial /></ProtectedRoute>} />
          {/* <Route path="/superadmin" element={<ProtectedRoute><SuperAdminPage /></ProtectedRoute>} /> */}
          <Route path="/contactus" element={<ProtectedRoute><ContactUs/></ProtectedRoute>} />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
