import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "context/AuthContext";

const ProtectedRoute = ({ element: Element, ...rest }) => {
	const { isAuthenticated } = useAuth();

	return isAuthenticated ? <Element {...rest} /> : <Navigate to="/admin" />;
};

export default ProtectedRoute;
