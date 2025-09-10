import React from "react";
import { useUserContext } from "../contexts/UserContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { user } = useUserContext();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
