import { useContext, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "./context/AppContext.jsx";

const ProtectedRoute = ({ children }) => {
  const { userData, getUserData } = useContext(AppContext);

  useEffect(() => {
    if (userData === null) {
      getUserData();
    }
  }, []);

  if (userData === null) {
    return <div>Checking authentication...</div>;
  }

  if (!userData) {
    return <Navigate to="/signin" replace />;
  }

  return children;
};

export default ProtectedRoute;
