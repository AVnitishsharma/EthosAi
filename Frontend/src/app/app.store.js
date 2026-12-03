import { configureStore } from "react-redux"
import authReducer from "../feature/auth/auth.slice"

export const store = configureStore({
  reducer: {
    auth : authReducer,
  }
})