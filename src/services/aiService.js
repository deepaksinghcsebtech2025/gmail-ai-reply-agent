import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const generateReply = async (emailText) => {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "You are a professional email reply assistant."
      },
      {
        role: "user",
        content: emailText
      }
    ]
  });

  return response.choices[0].message.content;
};