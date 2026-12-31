import { Search, Bell, CircleUserRound } from "lucide-react";

function Navbar() {
  return (
    <header className="topbar">
      <div className="topbar-mobile-brand">
        <span className="brand-mark small-mark">F</span>
        <span>FileSure</span>
      </div>

      <div className="breadcrumb">
        Workspace <span>/</span> <strong>Company Search</strong>
      </div>

      <div className="topbar-right">
        <div className="topbar-status">
          <span className="online-dot"></span>
          System online
        </div>
        <button className="icon-button" aria-label="Search">
          <Search size={19} />
        </button>
        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>
        <div className="profile-avatar">
          <CircleUserRound size={23} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;