import express from "express";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import twilio from "twilio";
import bodyParser from "body-parser";

import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import userRoutes from "./routes/users.js";
import scraperService from "./services/scraperService.js";
import { initializeDatabase } from "./database/init.js";

dotenv.config();
const app = express();

// Security middlewares
app.use(helmet());
app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? "https://yourdomain.com"
        : "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(bodyParser.urlencoded({ extended: false })); // ✅ Needed for Twilio webhooks

// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);

// Database config
const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_DATABASE || "ecommerce_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};
const pool = mysql.createPool(dbConfig);
app.locals.db = pool;

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);

// ✅ Twilio setup
const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

// --- Trigger call when ticket raised ---
app.post("/api/call-ticket", async (req, res) => {
  try {
    const { phone, issue } = req.body;  // ✅ accept phone + issue dynamically

    const call = await client.calls.create({
      to: phone, // ✅ dynamic number
      from: process.env.TWILIO_PHONE_NUMBER, // +19134235327
      url: `${process.env.SERVER_URL}/api/voice-response?issue=${encodeURIComponent(
        issue
      )}`,
    });

    console.log("📞 Call initiated:", call.sid);
    res.json({ success: true, callSid: call.sid });
  } catch (err) {
    console.error("❌ Call failed:", err.message);
    res.status(500).json({ error: "Failed to make call" });
  }
});

// --- Voice Response (TwiML) ---
app.all("/api/voice-response", (req, res) => {
  const issue = req.query.issue || "an unknown issue";
  const twiml = new twilio.twiml.VoiceResponse();

  twiml.say(
    { voice: "alice" },
    `Hello, this is your SpeakUpDesk assistant. A ticket has been raised for ${issue}.`
  );
  twiml.say(
    { voice: "alice" },
    "If you want to know the status, please say 'status'. If you want to talk to support, say 'support'."
  );

  twiml.gather({
    input: "speech",
    timeout: 5,
    action: `${process.env.SERVER_URL}/api/handle-speech`,
    method: "POST",
  });

  res.type("text/xml");
  res.send(twiml.toString());
});


// --- Handle Speech Response ---
app.post("/api/handle-speech", (req, res) => {
  const userSpeech = req.body.SpeechResult || "";
  console.log("🗣 User said:", userSpeech);

  const twiml = new twilio.twiml.VoiceResponse();

  if (userSpeech.toLowerCase().includes("status")) {
    twiml.say(
      { voice: "alice" },
      "Your ticket is currently pending. An agent will update you soon."
    );
  } else if (userSpeech.toLowerCase().includes("support")) {
    twiml.say({ voice: "alice" }, "Connecting you to live support...");
    twiml.dial("+919342869610"); // ✅ Connects to support agent
  } else {
    twiml.say(
      { voice: "alice" },
      "Sorry, I did not understand that. Please try again."
    );
  }

  res.type("text/xml");
  res.send(twiml.toString());
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// 404
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 3001;

async function startServer() {
  try {
    await pool.query("SELECT 1");
    console.log("✅ Database connected");

    await initializeDatabase(pool);
    scraperService.startPeriodicScraping();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}
startServer();

export default app;
