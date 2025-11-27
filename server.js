// --------------------------------------------------
// AI Resume Builder - FINAL CORRECTED SERVER.JS
// --------------------------------------------------

import express from "express";
import path from "path";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// -----------------------------------------
// MIDDLEWARE
// -----------------------------------------
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// -----------------------------------------
// CONNECT TO MONGODB
// -----------------------------------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));

// -----------------------------------------
// IMPORT MODELS
// -----------------------------------------
import User from "./models/User.js";
import Resume from "./models/Resume.js";

// -----------------------------------------
// AUTH MIDDLEWARE
// -----------------------------------------
import auth from "./middleware/auth.js";

// -----------------------------------------
// AI ROUTES (must be before HTML routes)
// -----------------------------------------
import aiRoutes from "./routes/ai.js";
app.use("/api/ai", aiRoutes);

// -----------------------------------------
// PUBLIC STATIC FOLDER
// -----------------------------------------
app.use(express.static(path.join(__dirname, "public")));


// ------------------------------------------------
// AUTH API (REGISTER + LOGIN)
// ------------------------------------------------
app.post("/api/auth", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      // Create new user
      user = await User.create({ name, email, password });
    } else {
      // Check password
      if (user.password !== password) {
        return res.status(400).json({ message: "Incorrect password" });
      }
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: "Auth failed", error: err.message });
  }
});


// ------------------------------------------------
// PROFILE ROUTES
// ------------------------------------------------
app.get("/api/profile", auth, async (req, res) => {
  const user = await User.findById(req.user).select("-password");
  res.json(user);
});

app.post("/api/profile", auth, async (req, res) => {
  const { name, headline, bio, education, photo } = req.body;

  await User.findByIdAndUpdate(req.user, {
    name,
    headline,
    bio,
    education,
    photo,
  });

  res.json({ message: "Profile saved" });
});


// ------------------------------------------------
// RESUME ROUTES
// ------------------------------------------------
app.post("/api/resumes", auth, async (req, res) => {
  try {
    const { title, template, content, data } = req.body;

    await Resume.create({
      user: req.user,
      title,
      template,
      content,
      data,
    });

    res.json({ message: "Resume saved" });
  } catch (err) {
    res.status(500).json({ message: "Save failed", error: err.message });
  }
});

app.get("/api/resumes", auth, async (req, res) => {
  const resumes = await Resume.find({ user: req.user }).sort({ createdAt: -1 });
  res.json(resumes);
});

app.get("/api/resumes/:id", auth, async (req, res) => {
  const resume = await Resume.findOne({
    _id: req.params.id,
    user: req.user,
  });

  if (!resume) return res.status(404).json({ message: "Resume not found" });

  res.json(resume);
});


// ------------------------------------------------
// MULTI-PAGE FRONTEND ROUTES
// (MUST BE AT BOTTOM OF SERVER.JS)
// ------------------------------------------------
app.get("/", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "index.html"))
);

app.get("/auth", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "auth.html"))
);

app.get("/builder", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "builder.html"))
);

app.get("/templates", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "templates.html"))
);

app.get("/profile", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "profile.html"))
);

app.get("/saved", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "saved.html"))
);


// ------------------------------------------------
// START SERVER
// ------------------------------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);




