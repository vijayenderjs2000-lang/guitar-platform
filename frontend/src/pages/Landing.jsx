const paths = [
  {
    emoji: "🌱",
    title: "Casual",
    desc: "Play songs you love, no pressure. 2 lessons/week.",
    color: "from-green-900/40 to-green-800/10 border-green-700/30",
    tag: "Relaxed pace",
  },
  {
    emoji: "🎯",
    title: "Standard",
    desc: "Steady progress from beginner to intermediate. 4 lessons/week.",
    color: "from-amber-900/40 to-amber-800/10 border-amber-700/30",
    tag: "Most popular",
  },
  {
    emoji: "🔥",
    title: "Intense",
    desc: "Fast-track to pro level. Daily lessons + exercises.",
    color: "from-red-900/40 to-red-800/10 border-red-700/30",
    tag: "Fast track",
  },
];

const instruments = [
  { emoji: "🎸", name: "6-String Guitar", status: "available" },
  { emoji: "🎵", name: "Ukulele", status: "coming" },
  { emoji: "🎹", name: "Keyboard", status: "coming" },
  { emoji: "🎸", name: "Bass Guitar", status: "coming" },
];

const features = [
  { icon: "🎬", title: "Video Lessons", desc: "High-quality lessons from real guitarists" },
  { icon: "🎵", title: "Interactive Tuner", desc: "Tune your guitar right in the browser" },
  { icon: "⏱️", title: "Metronome", desc: "Built-in metronome for practice sessions" },
  { icon: "📈", title: "Track Progress", desc: "See how far you've come, lesson by lesson" },
  { icon: "🗺️", title: "Custom Learning Plan", desc: "Adjust pace and style to fit your life" },
  { icon: "🆓", title: "100% Free", desc: "No subscriptions, no paywalls, ever" },
];

export default function Landing({ navigate }) {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#78350f33_0%,_transparent_70%)] pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <span className="inline-block text-xs font-semibold tracking-widest text-amber-400 uppercase mb-4 border border-amber-400/30 px-3 py-1 rounded-full">
            Free forever · No sign-up required
          </span>
          <h1 className="text-6xl md:text-7xl font-extrabold leading-none tracking-tight mb-6">
            Learn guitar.
            <br />
            <span className="text-amber-400">Your way.</span>
          </h1>
          <p className="text-slate-400 text-xl mb-10 max-w-xl mx-auto leading-relaxed">
            From your first chord to soloing like a pro — free, structured, and
            designed around how you want to learn.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate("lessons")}
              className="bg-amber-400 hover:bg-amber-300 text-black font-bold text-base px-8 py-3 rounded-full transition-all hover:scale-105"
            >
              Start learning for free →
            </button>
            <button
              onClick={() => navigate("lessons")}
              className="border border-white/20 hover:border-white/40 text-white text-base px-8 py-3 rounded-full transition-all"
            >
              Browse lessons
            </button>
          </div>
        </div>

        {/* Decorative guitar string lines */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full border-t border-amber-400/5"
              style={{ bottom: `${i * 22}px` }}
            />
          ))}
        </div>
      </section>

      {/* Instruments */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <p className="text-center text-xs tracking-widest text-slate-500 uppercase mb-8">
          Instruments covered
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instruments.map((inst) => (
            <div
              key={inst.name}
              className={`rounded-xl border p-5 text-center ${
                inst.status === "available"
                  ? "border-amber-500/40 bg-amber-900/10"
                  : "border-white/5 bg-white/2 opacity-50"
              }`}
            >
              <div className="text-3xl mb-2">{inst.emoji}</div>
              <div className="text-sm font-medium">{inst.name}</div>
              {inst.status === "coming" && (
                <div className="text-xs text-slate-500 mt-1">Coming soon</div>
              )}
              {inst.status === "available" && (
                <div className="text-xs text-amber-400 mt-1">Available now</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Learning Paths */}
      <section className="py-20 px-6 bg-white/2 border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-xs tracking-widest text-slate-500 uppercase mb-3">
            Your pace, your plan
          </p>
          <h2 className="text-3xl font-bold text-center mb-12">
            Pick how you want to learn
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {paths.map((p) => (
              <div
                key={p.title}
                className={`rounded-2xl border bg-gradient-to-b p-6 cursor-pointer hover:scale-105 transition-transform ${p.color}`}
                onClick={() => navigate("lessons")}
              >
                <div className="text-3xl mb-3">{p.emoji}</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">
                  {p.tag}
                </div>
                <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-14">
          Everything you need, nothing you don't
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-white/5 bg-white/2 p-6 hover:border-amber-500/30 transition-colors"
            >
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center border-t border-white/5">
        <h2 className="text-4xl font-extrabold mb-4">
          Ready to play your first chord?
        </h2>
        <p className="text-slate-400 mb-8">
          No credit card. No account. Just pick it up and play.
        </p>
        <button
          onClick={() => navigate("lessons")}
          className="bg-amber-400 hover:bg-amber-300 text-black font-bold text-base px-10 py-4 rounded-full transition-all hover:scale-105"
        >
          Start for free →
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6 text-center text-slate-600 text-sm">
        GuitarPath · Free forever · Built for learners everywhere
      </footer>
    </div>
  );
}
