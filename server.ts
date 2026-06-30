import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API Route: AI Doubt Buster proxying Gemini SDK server-side
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    
    // Check if key is available, fail gracefully and provide instructions to user
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      console.warn("GEMINI_API_KEY environment variable is missing or placeholder.");
      return res.status(200).json({
        reply: "🎓 Hey there! The Edusodes AI Doubt Buster is ready, but it looks like the GEMINI_API_KEY secret is not set in the workspace yet. Please add a valid Gemini key in Settings > Secrets to enable instant AI doubt solving!"
      });
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    // Format contents with conversation history for full multi-turn conversational memory
    let contents: any = message;
    if (Array.isArray(history) && history.length > 0) {
      // Filter out any invalid history entries to prevent API errors
      const validHistory = history.filter(h => h && h.role && Array.isArray(h.parts) && h.parts.length > 0 && h.parts[0].text);
      contents = [
        ...validHistory,
        { role: 'user', parts: [{ text: message }] }
      ];
    }

    // Generate content using the correct recommended model alias
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: "You are the Edusodes AI Doubt Buster, a cool, charismatic, and expert Social Science (SST) teacher for Class 10-12 students. You explain concepts in History, Geography, Civics, and Economics in an extremely engaging, Gen-Z friendly, clear, and highly scannable way. Use interesting real-world analogies, historical anecdotes, and neat bullet points to make studying feel like watching a blockbuster movie. Keep explanations moderately brief, clear, and focused on helping them excel in their CBSE board exams. End with a cool, motivational study slogan!",
        temperature: 0.7
      }
    });

    const replyText = response.text || "I was unable to search my SST library. Could you try asking again?";
    res.json({ reply: replyText });

  } catch (err: any) {
    console.error("Gemini server-side error: ", err);
    res.status(500).json({ 
      error: "AI server failed to process", 
      reply: "⚠️ Apologies, Edusoder! My digital brain is experiencing high traffic. Please check back in a few seconds." 
    });
  }
});

// Serve frontend assets
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite dev server middleware mounted successfully.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Serving production build from dist/");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Edusodes Server running on http://0.0.0.0:${PORT}`);
  });
}

start();
