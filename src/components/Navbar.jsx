export function Navbar({ currentPage, setCurrentPage, PAGES, profile, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="logo-circle" />
        <span className="logo-text">IA Colab</span>
      </div>
      {profile && (
        <nav className="navbar-nav">
          <button
            className={currentPage === PAGES.HOME ? "nav-btn active" : "nav-btn"}
            onClick={() => setCurrentPage(PAGES.HOME)}
          >
            Dashboard
          </button>
          <button
            className={currentPage === PAGES.CHAT ? "nav-btn active" : "nav-btn"}
            onClick={() => setCurrentPage(PAGES.CHAT)}
          >
            Chat
          </button>
          <button
            className={currentPage === PAGES.AUTOMATION ? "nav-btn active" : "nav-btn"}
            onClick={() => setCurrentPage(PAGES.AUTOMATION)}
          >
            Automação
          </button>
          <button
            className={currentPage === PAGES.VISION ? "nav-btn active" : "nav-btn"}
            onClick={() => setCurrentPage(PAGES.VISION)}
          >
            Visão
          </button>
          <button
            className={currentPage === PAGES.FUTURE_PROFILE ? "nav-btn active" : "nav-btn"}
            onClick={() => setCurrentPage(PAGES.FUTURE_PROFILE)}
          >
            Perfil Futuro
          </button>
          <button
            className={currentPage === PAGES.GOVERNANCE ? "nav-btn active" : "nav-btn"}
            onClick={() => setCurrentPage(PAGES.GOVERNANCE)}
          >
            Governança
          </button>
        </nav>
      )}
      {profile && (
        <div className="navbar-right">
          <span className="user-chip">
            {profile.name} • {profile.area}
          </span>
          <button className="logout-btn" onClick={onLogout}>
            Sair
          </button>
        </div>
      )}
    </header>
  );
}