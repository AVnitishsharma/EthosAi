import dotenv from "dotenv";
import express from "express";
dotenv.config();
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import cors from "cors";
import morgan from "morgan"
import chatRoute from "./routes/chat.routes.js";

const app = express();
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser());

app.use(express.json());
app.use(morgan("dev"))
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true,
}));

// Health check route
app.get("/", (req, res) => {
  res.send("Welcome to the backend server!");
});

app.use("/api/auth", authRouter);
app.use("/api/chats", chatRoute)

export default app;
