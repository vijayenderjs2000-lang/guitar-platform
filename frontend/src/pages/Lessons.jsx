import { useEffect, useState } from "react";

const LEVELS = ["all", "beginner", "intermediate", "advanced"];

const levelColors = {
  beginner: "text-green-400 bg-green-400/10 border-green-400/20",
  intermediate: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  advanced: "text-red-400 bg-red-400/10 border-red-400/20",
};

// Fallback lessons shown when DB has no data yet
const FALLBACK_LESSONS = [
  { id: 1, title: "How to Hold the Guitar", level: "beginner", description: "Proper posture and hand position for beginners." },
  { id: 2, title: "Your First Open Chords: Em, C, G", level: "beginner", description: "Learn the 3 most essential beginner chords." },
  { id: 3, title: "Strumming Patterns 101", level: "beginner", description: "Basic down-up strumming rhythm to get you started." },
  { id: 4, title: "Reading Guitar Tabs", level: "beginner", description: "How to read and use guitar tablature (tabs)." },
  { id: 5, title: "Barre Chords: F and Bm", level: "intermediate", description: "Unlock the guitar neck with moveable barre chord shapes." },
  { id: 6, title: "Pentatonic Scale Basics", level: "intermediate", description: "The foundation of guitar soloing in any genre." },
  { id: 7, title: "Fingerpicking Patterns", level: "intermediate", description: "Classical and folk fingerpicking techniques." },
  { id: 8, title: "Lead Guitar: Bends & Vibrato", level: "advanced", description: "Add expression and feel to your guitar solos." },
  { id: 9, title: "Music Theory for Guitarists", level: "advanced", description: "Keys, scales, modes, and how they apply on the fretboard." },
];

export default function Lessons({ onSelectLesson }) {
  const [lessons, setLessons] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    setLoading(true);
    const url =
      filter === "all"
        ? "http://localhost:5000/api/lessons"
        : `http://localhost:5000/api/lessons?level=${filter}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setLessons(data);
          setUsingFallback(false);
        } else {
          // DB table is empty — show fallback sample data
          const filtered =
            filter === "all"
              ? FALLBACK_LESSONS
              : FALLBACK_LESSONS.filter((l) => l.level === filter);
          setLessons(filtered);
          setUsingFallback(true);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load lessons. Is the backend running?");
        setLoading(false);
      });
  }, [filter]);

  const filtered = lessons;

  return (
    <div className="pt-24 px-6 max-w-5xl mx-auto pb-20">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold mb-2">All Lessons</h1>
        <p className="text-slate-400">
          Start anywhere — every lesson is free, always.
        </p>
      </div>

      {/* Level filter */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {LEVELS.map((lvl) => (
          <button
            key={lvl}
            onClick={() => setFilter(lvl)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all capitalize ${
              filter === lvl
                ? "bg-amber-400 text-black border-amber-400"
                : "border-white/10 text-slate-400 hover:border-white/30 hover:text-white"
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {usingFallback && (
        <div className="mb-6 text-xs text-amber-400/70 bg-amber-400/5 border border-amber-400/20 rounded-lg px-4 py-2">
          💡 Showing sample lessons — add real lessons in your Supabase table to replace these.
        </div>
      )}

      {error && (
        <div className="text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3 mb-6 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid md:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-36 rounded-xl bg-white/5 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {filtered.map((lesson, i) => (
            <button
              key={lesson.id}
              onClick={() => onSelectLesson(lesson)}
              className="text-left rounded-xl border border-white/5 bg-white/2 p-5 hover:border-amber-500/40 hover:bg-white/5 transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-slate-600 text-xs font-mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full border capitalize ${
                    levelColors[lesson.level] || "text-slate-400 bg-slate-400/10 border-slate-400/20"
                  }`}
                >
                  {lesson.level}
                </span>
              </div>
              <h3 className="font-semibold text-sm leading-snug mb-2 group-hover:text-amber-300 transition-colors">
                {lesson.title}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-2">
                {lesson.description}
              </p>
            </button>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="text-center py-20 text-slate-500">
          <p className="text-4xl mb-3">🎸</p>
          <p>No lessons found for this level yet.</p>
          <p className="text-xs mt-1">Check back soon — more are being added!</p>
        </div>
      )}
    </div>
  );
}
