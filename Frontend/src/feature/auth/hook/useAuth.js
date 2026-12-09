import { useDispatch } from "react-redux";
import { register, login, getme } from "../service/auth.api";
import { setUser, setLoading, setError } from "../auth.slice";
import { Navigate } from "react-router";

export function useAuth() {
  const dispatch = useDispatch();

  // REGISTER
  async function HandleRegister({ email, username, password }) {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const data = await register({ email, username, password });
      return data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Registration failed by hook";

      dispatch(setError(message));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  }

  // LOGIN
  async function HandleLogin({ email, password }) {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const data = await login({ email, password });

      // Check email verification
      if (data.verified === false || data.user?.verified === false) {
        dispatch(setUser(null));

        return {
          success: false,
          verified: false,
          message: "Please verify your email first"
        };
      }

      dispatch(setUser(data.user ?? data));

      return data;

    } catch (error) {
      const message =
        error.response?.data?.message || "Login failed";

      dispatch(setError(message));
      throw error;

    } finally {
      dispatch(setLoading(false));
    }
  }

  // GET CURRENT USER (GET ME)
  async function HandleGetMe() {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const data = await getme();
      const userData = data.user ?? data;

      dispatch(setUser(userData));
      return userData;
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to fetch user";

      dispatch(setError(message));
      dispatch(setUser(null));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  }

  return {
    HandleRegister,
    HandleLogin,
    HandleGetMe,
  };
}