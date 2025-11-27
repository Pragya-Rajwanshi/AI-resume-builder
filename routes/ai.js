import express from "express";
import fetch from "node-fetch";
import auth from "../middleware/auth.js";

const router = express.Router();

const HF_URL = process.env.HF_MODEL_URL;
const HF_TOKEN = process.env.HF_TOKEN;

// ----------------------
// 1. Suggest Improvement
// ----------------------
router.post("/suggest", auth, async (req, res) => {
  try {
    const { type, content } = req.body;

    if (!content) return res.status(400).json({ message: "Content empty" });

    const prompt = `Improve this ${type} for a resume:\n${content}`;

    const response = await fetch(HF_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: prompt }),
    });

    const data = await response.json();

    if (data.error) return res.status(500).json({ message: data.error });

    res.json({ suggestion: data[0]?.generated_text || content });
  } catch (err) {
    res.status(500).json({ message: "AI Suggestion failed" });
  }
});

// ------------------------
// 2. Generate Resume AI
// ------------------------
router.post("/generate", auth, async (req, res) => {
  try {
    const { summary, experience, skills, extra } = req.body;

    const prompt = `
Generate resume content:
Summary: ${summary}
Experience: ${experience}
Skills: ${skills}
Extra: ${extra}
`;

    const response = await fetch(HF_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: prompt }),
    });

    const data = await response.json();

    if (data.error) return res.status(500).json({ message: data.error });

    res.json({ output: data[0]?.generated_text || "" });
  } catch (err) {
    res.status(500).json({ message: "AI Generate failed" });
  }
});

// ------------------------
// 3. Auto Resume from Profile
// ------------------------
router.post("/auto-resume", auth, async (req, res) => {
  try {
    const { profile, skills, experience } = req.body;

    const prompt = `
Create a resume:
Name: ${profile.name}
Headline: ${profile.headline}
Bio: ${profile.bio}
Skills: ${skills}
Experience: ${experience}
`;

    const response = await fetch(HF_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: prompt }),
    });

    const data = await response.json();

    res.json({ resume: data[0]?.generated_text || "" });
  } catch (err) {
    res.status(500).json({ message: "Auto resume failed" });
  }
});

// ------------------------
// 4. Tailor Resume to Job
// ------------------------
router.post("/tailor-resume", auth, async (req, res) => {
  try {
    const { resume, jobDescription } = req.body;

    const prompt = `
Tailor this resume:
${resume}

To match this job description:
${jobDescription}
`;

    const response = await fetch(HF_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: prompt }),
    });

    const data = await response.json();

    res.json({ tailored: data[0]?.generated_text || resume });
  } catch (err) {
    res.status(500).json({ message: "Tailoring failed" });
  }
});

export default router;

