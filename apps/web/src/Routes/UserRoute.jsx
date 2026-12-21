import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function UserRoute({ children }) {
  const { user, token } = useSelector((state) => state.auth);

  if (!token || !user) {
    return <Navigate to="/Login" replace />;
  }

  if (user.role !== 0) {
    return <Navigate to="/dashboard/admin" replace />;
  }

  return children;
}
