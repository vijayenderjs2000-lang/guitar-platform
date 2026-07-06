import { useState } from "react";

export default function BugReportModal({ currentPage, onClose }) {
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const submit = async () => {
    if (!description.trim()) return;
    setStatus("loading");

    try {
      const res = await fetch("http://localhost:5000/api/bug-reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description,
          page: currentPage,
          user_email: email || null,
        }),
      });

      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="bg-[#1a1a22] border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        {status === "success" ? (
          <div className="text-center py-6">
            <div className="text-4xl mb-3">✅</div>
            <h3 className="text-lg font-bold mb-2">Report received</h3>
            <p className="text-slate-400 text-sm mb-6">
              Thanks for helping improve GuitarPath! We'll look into it.
            </p>
            <button
              onClick={onClose}
              className="bg-amber-400 hover:bg-amber-300 text-black font-semibold px-6 py-2 rounded-full text-sm transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg">🐛 Report a problem</h3>
              <button
                onClick={onClose}
                className="text-slate-500 hover:text-white transition-colors text-xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">
                  What went wrong? <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the problem — what did you expect vs. what happened?"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400/50 resize-none h-28"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">
                  Your email (optional — only if you want a reply)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400/50"
                />
              </div>

              <div className="text-xs text-slate-600">
                Page: <span className="text-slate-500">{currentPage}</span>
              </div>

              {status === "error" && (
                <p className="text-red-400 text-xs">
                  Something went wrong submitting. Please try again.
                </p>
              )}

              <div className="flex gap-3 pt-1">
                <button
                  onClick={onClose}
                  className="flex-1 py-2 rounded-lg border border-white/10 text-sm text-slate-400 hover:text-white hover:border-white/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={submit}
                  disabled={!description.trim() || status === "loading"}
                  className="flex-1 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-black font-semibold text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? "Sending..." : "Submit report"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
