export default function Navbar({ navigate, onReportBug, user, onLogout }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0e0e12]/90 backdrop-blur border-b border-white/5 px-6 py-4 flex items-center justify-between">
      <button onClick={() => navigate("landing")}
        className="flex items-center gap-2 text-amber-400 font-bold text-lg tracking-tight hover:text-amber-300 transition-colors">
        🎸 GuitarPath
      </button>
      <div className="flex items-center gap-4">
        <button onClick={() => navigate("lessons")} className="text-sm text-slate-300 hover:text-white transition-colors">Lessons</button>
        {user ? (
          <>
            <span className="text-xs text-slate-500 hidden sm:block">{user.email}</span>
            <button onClick={onLogout} className="text-sm text-slate-400 hover:text-white transition-colors">Log out</button>
          </>
        ) : (
          <button onClick={() => navigate("auth")}
            className="bg-amber-400 hover:bg-amber-300 text-black text-sm font-semibold px-4 py-1.5 rounded-full transition-colors">
            Sign in
          </button>
        )}
      </div>
    </nav>
  );
}
