import { RouterProvider } from "react-router";
import { router } from "./app.routes.jsx";
import { useAuth } from "../feature/auth/hook/useAuth.js";
import { useEffect } from "react";

const App = () => {
  const { HandleGetMe } = useAuth();

  useEffect(() => {
    HandleGetMe();
  }, []);

  return <RouterProvider router={router} />;
};

export default App;