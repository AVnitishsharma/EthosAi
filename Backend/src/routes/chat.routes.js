import { Router } from "express";
import { getAllChats, getChat, sendMessage } from "../controllers/chat.controlers.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

const chatRoute = Router();

chatRoute.post("/message", authenticateToken ,sendMessage)

chatRoute.get("/", authenticateToken, getAllChats)

chatRoute.get("/:chatId", authenticateToken, getChat)

export default chatRoute;