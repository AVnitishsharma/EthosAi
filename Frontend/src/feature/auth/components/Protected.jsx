import { useSelector } from "react-redux";
import { Navigate } from "react-router";

const Protected = ({ children }) => {
  const { user, loading } = useSelector(
    (state) => state.auth
  );

  console.log("User Protected:", user);
  console.log("Loading:", loading);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.verified === false) {
  return <Navigate to="/verify-email" replace />;
}

  return children;
};

export default Protected;