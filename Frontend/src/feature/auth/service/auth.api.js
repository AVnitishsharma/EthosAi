import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
})

export async function register({email, username, passward}) {
  const response = await api.post("/api/auth/register", {email, username, passward})
  return response.data
}

export async function login(email, passward) {
  const response = await api.post("/api/auth/login", {email, passward})
  return response.data
}

export async function getme() {
  const response = await api.get("api/auth/get-me")
  return response.data
}