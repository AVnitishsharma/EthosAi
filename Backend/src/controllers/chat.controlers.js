import { generateChatTitle, genrateResponse } from "../services/ai.service.js";

import chatModel from "../model/chat.model.js";
import messageModel from "../model/massage.model.js";

export async function sendMessage(req, res) {
  try {
    const { message, chatId } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        message: "Message is required"
      });
    }
    
    let chat;

    if (chatId) {
      chat = await chatModel.findOne({
        _id: chatId,
        user: req.user.id
      });

      if (!chat) {
        return res.status(404).json({
          message: "Chat not found"
        });
      }
    } else {
      const title = await generateChatTitle(message);

      chat = await chatModel.create({
        user: req.user.id,
        title
      });
    }

    await messageModel.create({
      chat: chat._id,
      context: message,
      role: "user"
    });

    const conversation = await messageModel
      .find({ chat: chat._id })
      .sort({ createdAt: 1, _id: 1 })
      .select("context role")
      .lean();

    const result = await genrateResponse(
      conversation.map(({ context, role }) => ({ content: context, role }))
    );

    const aiMessage = await messageModel.create({
      chat: chat._id,
      context: result,
      role: "ai"
    });

    return res.status(200).json({
      aiMessage: result,
      chat,
      message: aiMessage
    });

  } catch (error) {
    console.error("Send Message Error:", error);

    return res.status(500).json({
      message: "Something went wrong",
      error: error,
    });
  }
}


export async function getAllChats(req, res) {
  try {
    const chats = await chatModel
      .find({
        user: req.user.id
      })
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Chats fetched successfully",
      chats
    });

  } catch (error) {
    console.error("Get All Chats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

export async function getChat(req, res) {
  try {
    const { chatId } = req.params;

    const chat = await chatModel.findOne({
      _id: chatId,
      user: req.user.id
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found"
      });
    }

    const messages = await messageModel
      .find({
        chat: chat._id
      })
      .sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      chat,
      messages
    });

  } catch (error) {
    console.error("Get Chat Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}