import { createBrowserRouter } from "react-router";
import Login from "../feature/auth/page/Login";
import Register from "../feature/auth/page/Register";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <h1>Home page</h1>,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
])
