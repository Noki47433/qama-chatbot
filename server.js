import dotenv from "dotenv";
dotenv.config(); // loads the .env file

import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // now it will read your key
});

console.log("API Key loaded:", !!process.env.OPENAI_API_KEY);


app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  const hotelInfo = `
  Hotel Qama is located at Rruga Dardania, Fushë Kosovë 12000.
  We offer Deluxe Queen Room and Deluxe Double Room, both with breakfast, Wi-Fi, and free parking.
  The hotel includes a restaurant with local and international food.
  Check-in is at 13:00 and check-out at 11:00.
  Contact: +383 45 499 994 | info@hotelqama.com
  Languages supported: English, Albanian, Turkish, German.
  Be polite, short, and helpful.
  `;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are Qama Assistant, an AI receptionist for Hotel Qama." },
        { role: "user", content: `Hotel data: ${hotelInfo}` },
        { role: "user", content: userMessage },
      ],
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (err) {
    console.error("❌ OpenAI Error:", err);
    res.status(500).json({ reply: "⚠️ Something went wrong with the AI.", error: err.message });
  }
  
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
