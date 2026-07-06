import { useState, useRef, useEffect } from "react";
import { supabase } from "../supabase";

const levelColors = {
  beginner: "text-green-400 bg-green-400/10 border-green-400/20",
  intermediate: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  advanced: "text-red-400 bg-red-400/10 border-red-400/20",
};

function Metronome() {
  const [bpm, setBpm] = useState(80);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);
  const audioCtxRef = useRef(null);

  const playClick = () => {
    const ctx = audioCtxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.05);
  };

  const toggle = () => {
    if (running) {
      clearInterval(intervalRef.current);
      setRunning(false);
    } else {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      playClick();
      intervalRef.current = setInterval(playClick, (60 / bpm) * 1000);
      setRunning(true);
    }
  };

  const changeBpm = (val) => {
    const newBpm = Math.min(200, Math.max(20, val));
    setBpm(newBpm);
    if (running) {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(playClick, (60 / newBpm) * 1000);
    }
  };

  return (
    <div className="rounded-xl border border-white/10 bg-white/3 p-5">
      <h3 className="font-semibold mb-4">⏱️ Metronome</h3>
      <div className="flex items-center gap-4 mb-4">
        <button onClick={() => changeBpm(bpm - 5)} className="w-8 h-8 rounded-full border border-white/20 hover:border-white/40 text-sm transition-colors">−</button>
        <div className="text-center">
          <div className={`text-3xl font-bold transition-colors ${running ? "text-amber-400" : "text-white"}`}>{bpm}</div>
          <div className="text-xs text-slate-500">BPM</div>
        </div>
        <button onClick={() => changeBpm(bpm + 5)} className="w-8 h-8 rounded-full border border-white/20 hover:border-white/40 text-sm transition-colors">+</button>
      </div>
      <input type="range" min="20" max="200" value={bpm}
        onChange={(e) => changeBpm(Number(e.target.value))}
        className="w-full mb-4 accent-amber-400" />
      <button onClick={toggle}
        className={`w-full py-2 rounded-lg font-semibold text-sm transition-all ${running ? "bg-red-500 hover:bg-red-400 text-white" : "bg-amber-400 hover:bg-amber-300 text-black"}`}>
        {running ? "⏹ Stop" : "▶ Start"}
      </button>
    </div>
  );
}

export default function LessonDetail({ lesson, navigate, user }) {
  const [tab, setTab] = useState("overview");
  const [completed, setCompleted] = useState(false);
  const [saving, setSaving] = useState(false);

  // Load existing progress when lesson opens
  useEffect(() => {
    if (!user || !lesson) return;
    supabase
      .from("user_progress")
      .select("id")
      .eq("user_id", user.id)
      .eq("lesson_id", lesson.id)
      .maybeSingle()
      .then(({ data }) => setCompleted(!!data));
  }, [user, lesson]);

  const toggleComplete = async () => {
    if (!user) { navigate("auth"); return; }
    setSaving(true);
    if (completed) {
      await supabase.from("user_progress")
        .delete()
        .eq("user_id", user.id)
        .eq("lesson_id", lesson.id);
      setCompleted(false);
    } else {
      await supabase.from("user_progress")
        .insert([{ user_id: user.id, lesson_id: lesson.id }]);
      setCompleted(true);
    }
    setSaving(false);
  };

  if (!lesson) return (
    <div className="pt-32 text-center text-slate-400">
      <p>No lesson selected.</p>
      <button onClick={() => navigate("lessons")} className="mt-4 text-amber-400 hover:underline">← Back to lessons</button>
    </div>
  );

  return (
    <div className="pt-24 pb-20 px-6 max-w-5xl mx-auto">
      <button onClick={() => navigate("lessons")} className="text-slate-500 hover:text-white text-sm mb-6 flex items-center gap-1 transition-colors">
        ← All Lessons
      </button>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-3">
            <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${levelColors[lesson.level] || "text-slate-400 bg-slate-400/10 border-slate-400/20"}`}>
              {lesson.level}
            </span>
            <span className="text-xs text-slate-500">6-String Guitar</span>
          </div>

          <h1 className="text-3xl font-extrabold mb-4">{lesson.title}</h1>
          <p className="text-slate-400 mb-6">{lesson.description}</p>

          <div className="rounded-2xl bg-white/3 border border-white/10 aspect-video flex items-center justify-center mb-6 group cursor-pointer hover:border-amber-500/30 transition-colors">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-amber-400/20 border-2 border-amber-400 flex items-center justify-center text-amber-400 text-2xl mx-auto mb-3">▶</div>
              <p className="text-slate-400 text-sm">Video lesson coming soon</p>
            </div>
          </div>

          <div className="flex gap-1 border-b border-white/10 mb-6">
            {["overview", "tabs", "chords"].map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-2 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${tab === t ? "text-amber-400 border-amber-400" : "text-slate-500 border-transparent hover:text-white"}`}>
                {t}
              </button>
            ))}
          </div>

          {tab === "overview" && (
            <div className="text-slate-300 text-sm leading-relaxed space-y-4">
              <p>This lesson covers <strong>{lesson.title}</strong>. Follow the steps below and use the metronome to keep time.</p>
              <ol className="list-decimal list-inside space-y-2 text-slate-400">
                <li>Read through the lesson before picking up your guitar.</li>
                <li>Practice slowly — accuracy beats speed every time.</li>
                <li>Set the metronome to 60 BPM and play along.</li>
                <li>Increase BPM by 5 each time it feels comfortable.</li>
                <li>Mark complete when you can play cleanly at 100 BPM.</li>
              </ol>
            </div>
          )}
          {tab === "tabs" && (
            <div className="font-mono text-sm bg-white/3 rounded-xl p-5 border border-white/10">
              <pre className="text-green-400 text-xs overflow-x-auto">{[
              "e |---0---0---0---0---|",
              "B |---0---0---1---1---|",
              "G |---0---0---0---0---|",
              "D |---2---2---2---2---|",
              "A |---2---2---3---3---|",
              "E |---0---0---0---0---|",
              "      Em      C"
            ].join("\n")}</pre>
            </div>
          )}
          {tab === "chords" && (
            <div className="grid grid-cols-3 gap-3">
              {["Em", "C", "G", "D", "Am", "F"].map((chord) => (
                <div key={chord} className="rounded-xl border border-white/10 bg-white/3 p-4 text-center">
                  <div className="text-xl font-bold text-amber-400 mb-2">{chord}</div>
                  <p className="text-xs text-slate-600">Chord diagram</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 flex items-center gap-4">
            <button onClick={toggleComplete} disabled={saving}
              className={`px-6 py-3 rounded-full font-semibold text-sm transition-all disabled:opacity-50 ${completed ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-amber-400 hover:bg-amber-300 text-black"}`}>
              {saving ? "Saving..." : completed ? "✓ Completed!" : "Mark as complete"}
            </button>
            {!user && (
              <p className="text-xs text-slate-500">
                <button onClick={() => navigate("auth")} className="text-amber-400 hover:underline">Sign in</button> to save progress
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <Metronome />
          <div className="rounded-xl border border-white/10 bg-white/3 p-5 text-sm space-y-3">
            <h3 className="font-semibold">Lesson info</h3>
            <div className="flex justify-between text-slate-400"><span>Level</span><span className="capitalize text-white">{lesson.level}</span></div>
            <div className="flex justify-between text-slate-400"><span>Instrument</span><span className="text-white">6-String Guitar</span></div>
            <div className="flex justify-between text-slate-400"><span>Duration</span><span className="text-white">~15 min</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
