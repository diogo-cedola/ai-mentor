import { useState, useEffect } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Chat } from "./pages/Chat";
import { Automation } from "./pages/Automation";
import { Vision } from "./pages/Vision";
import { FutureProfile } from "./pages/FutureProfile";
import { Governance } from "./pages/Governance";
import "./styles/global.css";

const PAGES = {
  HOME: "home",
  CHAT: "chat",
  AUTOMATION: "automation",
  VISION: "vision",
  FUTURE_PROFILE: "future_profile",
  GOVERNANCE: "governance",
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.HOME);
  const [profile, setProfile] = useLocalStorage("profile", null);

  useEffect(() => {
    if (!profile) {
      setCurrentPage(PAGES.HOME);
    }
  }, [profile]);

  const handleLogout = () => {
    // remover dados principais do localStorage
    window.localStorage.removeItem("profile");
    window.localStorage.removeItem("chatHistory");
    window.localStorage.removeItem("tasks");
    window.localStorage.removeItem("environmentInsights");
    window.localStorage.removeItem("generatedProfile");
    window.localStorage.removeItem("governanceLog");

    // limpar estado do React
    setProfile(null);
    setCurrentPage(PAGES.HOME);
  };

  const renderPage = () => {
    if (!profile) {
      return <Home setProfile={setProfile} />;
    }

    switch (currentPage) {
      case PAGES.CHAT:
        return <Chat profile={profile} />;
      case PAGES.AUTOMATION:
        return <Automation profile={profile} />;
      case PAGES.VISION:
        return <Vision profile={profile} />;
      case PAGES.FUTURE_PROFILE:
        return <FutureProfile profile={profile} />;
      case PAGES.GOVERNANCE:
        return <Governance />;
      default:
        return <Home setProfile={setProfile} profile={profile} />;
    }
  };

  return (
    <div className="app-root">
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        PAGES={PAGES}
        profile={profile}
        onLogout={handleLogout}
      />
      <main className="app-main">{renderPage()}</main>
    </div>
  );
}