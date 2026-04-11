import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-saffron-400 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="font-devanagari text-saffron-700 text-xl mt-4">नर्मदे हर!</p>
        </div>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}
