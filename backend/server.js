const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

console.log(
  "Gemini API Key loaded:",
  process.env.GEMINI_API_KEY ? "YES" : "NO"
);

const app = express();

app.use(cors());
app.use(express.json());

let ai;

async function initializeGemini() {
  const { GoogleGenAI } = await import("@google/genai");

  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });
}

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.post("/api/search", async (req, res) => {
  try {
    const { query } = req.body;

const response = await ai.models.generateContent({
  model: "gemini-3.1-flash-lite",
  contents: `
You are a movie recommendation system.

Based on the user's query: "${query}"

Recommend exactly 5 movies.

Return only the movie names separated by commas.

Example:
3 Idiots, Hera Pheri, Golmaal, Chhichhore, Munna Bhai M.B.B.S.
`,
});

    res.json({
      result: response.text,
    });
  } catch (err) {
    console.error("Gemini Error:", err);

    res.status(500).json({
      error: err.message,
    });
  }
});

initializeGemini()
  .then(() => {
    app.listen(5000, () => {
      console.log("✅ Server running on http://localhost:5000");
    });
  })
  .catch((err) => {
    console.error("❌ Gemini initialization failed:", err);
  });