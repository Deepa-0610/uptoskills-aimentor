import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// @desc Get AI response
// @route POST /api/ai/ask
// @access Public
const askAI = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ message: "Prompt is required" });
    }

    // ✅ FIXED MODEL
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    res.json({ answer: text });
  } catch (error) {
    console.error("AI ERROR:", error);
    res.status(500).json({
      message: "AI service failed",
      error: error.message,
    });
  }
};

export { askAI };
