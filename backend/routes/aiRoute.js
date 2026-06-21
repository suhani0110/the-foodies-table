import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

router.post("/recommend", async (req, res) => {
  try {
    const { message } = req.body;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });
    console.log("API KEY =", process.env.GEMINI_API_KEY ? "FOUND" : "NOT FOUND");
     console.log("MESSAGE =", message);

    const result = await model.generateContent(message);

    res.status(200).json({
      success: true,
      reply: result.response.text(),
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "AI failed",
    });
  }
});
//console.log("GEMINI =", process.env.GEMINI_API_KEY);

export default router;