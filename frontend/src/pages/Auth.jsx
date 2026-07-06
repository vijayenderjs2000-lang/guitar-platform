import { useState } from "react";
import { supabase } from "../supabase";

export default function Auth({ onAuth }) {
  const [mode, setMode] = useState("login"); // login | signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const submit = async () => {
    setError(""); setSuccess(""); setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setSuccess("Check your email to confirm your account!");
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        onAuth(data.user);
      }
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0e0e12] flex items-center justify-center px-6">
      <div className="w-full max-w-sm bg-white/3 border border-white/10 rounded-2xl p-8">
        <div className="text-center mb-8">
          <div className="text-3xl mb-2">🎸</div>
          <h1 className="text-xl font-bold">
            {mode === "login" ? "Welcome back" : "Join GuitarPath"}
          </h1>
          <p className="text-slate-500 text-sm mt-1">Free forever. No credit card.</p>
        </div>

        <div className="space-y-3">
          <input
            type="email" placeholder="Email" value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400/50"
          />
          <input
            type="password" placeholder="Password" value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === "Enter" && submit()}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400/50"
          />

          {error && <p className="text-red-400 text-xs">{error}</p>}
          {success && <p className="text-green-400 text-xs">{success}</p>}

          <button
            onClick={submit} disabled={loading || !email || !password}
            className="w-full bg-amber-400 hover:bg-amber-300 text-black font-bold py-2.5 rounded-lg text-sm transition-colors disabled:opacity-40"
          >
            {loading ? "..." : mode === "login" ? "Log in" : "Create account"}
          </button>
        </div>

        <p className="text-center text-slate-500 text-xs mt-6">
          {mode === "login" ? "No account? " : "Already have one? "}
          <button onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }}
            className="text-amber-400 hover:underline">
            {mode === "login" ? "Sign up" : "Log in"}
          </button>
        </p>
      </div>
    </div>
  );
}
