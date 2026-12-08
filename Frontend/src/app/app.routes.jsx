import { createBrowserRouter } from "react-router";
import Login from "../feature/auth/page/Login";
import Register from "../feature/auth/page/Register";
import Dasword from "../feature/chat/page/Dasword";
import Protected from "../feature/auth/components/Protected";
import VerifyEmail from "../feature/auth/page/VarifyEmail";


export const router = createBrowserRouter([
  {
    path: "/",
    element:
      <Protected>
        <Dasword />
      </Protected>,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/verify-email",
    element: <VerifyEmail />,
  },
])
