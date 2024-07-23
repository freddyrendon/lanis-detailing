import React from "react";
import { Navigate, Route } from "react-router-dom";
import { useAuth } from "./AuthContext";

const ProtectedRoute = ({ element: Element, ...rest }) => {
  const { isAuthenticated } = useAuth();

  return (
    <Route
      {...rest}
      element={isAuthenticated ? Element : <Navigate to="/admin" />}
    />
  );
};

export default ProtectedRoute;
