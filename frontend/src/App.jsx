import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import Landing from "./pages/Landing";
import Lessons from "./pages/Lessons";
import LessonDetail from "./pages/LessonDetail";
import Auth from "./pages/Auth";
import BugReportModal from "./components/BugReportModal";
import Navbar from "./components/Navbar";

export default function App() {
  const [page, setPage] = useState("landing");
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [showBugModal, setShowBugModal] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
  }, []);

  const navigate = (to, data = null) => {
    setPage(to); if (data) setSelectedLesson(data); window.scrollTo(0, 0);
  };

  const logout = async () => { await supabase.auth.signOut(); setUser(null); navigate("landing"); };

  if (page === "auth") return <Auth onAuth={(u) => { setUser(u); navigate("landing"); }} />;

  return (
    <div className="min-h-screen bg-[#0e0e12] text-white font-sans">
      <Navbar navigate={navigate} onReportBug={() => setShowBugModal(true)} user={user} onLogout={logout} />
      {page === "landing" && <Landing navigate={navigate} user={user} />}
      {page === "lessons" && <Lessons navigate={navigate} onSelectLesson={(l) => navigate("lesson", l)} />}
      {page === "lesson" && <LessonDetail lesson={selectedLesson} navigate={navigate} user={user} />}
      {showBugModal && <BugReportModal currentPage={page} onClose={() => setShowBugModal(false)} />}
      <button onClick={() => setShowBugModal(true)}
        className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-500 text-white text-xs px-3 py-2 rounded-full shadow-lg transition-all z-50">
        🐛 Report a problem
      </button>
    </div>
  );
}
