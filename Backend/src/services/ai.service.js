import { ChatGoogle } from "@langchain/google"
import {ChatGroq} from "@langchain/groq"
import { AIMessage, HumanMessage, SystemMessage } from "langchain"

const googleModel = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
})

const titleModel = new ChatGroq({
  model: "openai/gpt-oss-20b",
  apiKey: process.env.GROQ_API_KEY,
});


export async function genrateResponse(message) {
  const response = await googleModel.invoke(message.map(msg => {
    if(msg.role == "user"){
      return new HumanMessage(msg.content)
    } else if (msg.role == "ai") {
      return new AIMessage(msg.content)
    }
  }))

  return response.text
}

export async function generateChatTitle(message) {
  const response = await titleModel.invoke([
    new SystemMessage(`
      You are an expert chat title generator.

      Your task is to generate a short, meaningful title
      based on the user's message.

      Follow these rules:
      - Generate a title of 3 to 6 words.
      - Keep the title concise and descriptive.
      - Understand the main intent of the message.
      - Use the same language as the user's message.
      - Do not use quotation marks.
      - Do not add explanations or extra text.
      - Do not use prefixes like "Title:".
      - Avoid generic titles like "New Chat" or "General Discussion".
      - Return only the generated title.
    `),

    new HumanMessage(`
      Generate a suitable title for the following user message:

      User Message:
      ${message}

      Remember:
      - Identify the main topic and intent.
      - Focus on what the user actually wants to discuss.
      - Do not answer the user's question.
      - Generate only a short title.
      `)
  ]);

  return response.content.trim();
}