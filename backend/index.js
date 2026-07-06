import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Supabase
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

app.use(cors());
app.use(express.json());

// ─── Health Check ───────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Backend is alive and connected!",
    timestamp: new Date().toISOString(),
  });
});

// ─── Lessons ────────────────────────────────────────────────────

// GET all lessons (optionally filter by level: /api/lessons?level=beginner)
app.get("/api/lessons", async (req, res) => {
  try {
    const { level } = req.query;

    let query = supabase.from("lessons").select("*").order("created_at");

    if (level) {
      query = query.eq("level", level);
    }

    const { data, error } = await query;

    if (error) throw error;

    res.json(data);
  } catch (err) {
    console.error("Error fetching lessons:", err.message);
    res.status(500).json({ error: "Failed to fetch lessons" });
  }
});

// GET a single lesson by ID
app.get("/api/lessons/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("lessons")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Lesson not found" });

    res.json(data);
  } catch (err) {
    console.error("Error fetching lesson:", err.message);
    res.status(500).json({ error: "Failed to fetch lesson" });
  }
});

// ─── Bug Reports ─────────────────────────────────────────────────

// POST a bug report (from the "Report a problem" button)
app.post("/api/bug-reports", async (req, res) => {
  try {
    const { description, page, user_email } = req.body;

    if (!description) {
      return res.status(400).json({ error: "Description is required" });
    }

    const { data, error } = await supabase
      .from("bug_reports")
      .insert([{ description, page, user_email }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ message: "Bug report submitted!", report: data });
  } catch (err) {
    console.error("Error saving bug report:", err.message);
    res.status(500).json({ error: "Failed to save bug report" });
  }
});

// ─── Start Server ────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
  console.log(`📦 Connected to Supabase: ${process.env.SUPABASE_URL}`);
});
