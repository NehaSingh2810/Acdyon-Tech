import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("prepPilotUser");

    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch {
        return null;
      }
    }

    return null;
  });

  const handleLogout = () => {
    localStorage.removeItem("prepPilotToken");
    localStorage.removeItem("prepPilotUser");

    setUser(null);

    navigate("/");
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav className="glass-panel mx-auto flex h-16 items-center justify-between rounded-full px-6 shadow-2xl transition-all duration-300">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-accent-purple to-accent-pink font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-transform duration-300 group-hover:scale-105">
            P
          </div>
          <span className="text-lg font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-white/90">
            PrepPilot
          </span>
        </Link>

        {/* Navigation - Centered Desktop Link Tabs */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            to="/practice"
            className="text-sm font-medium text-gray-400 transition-colors duration-200 hover:text-white"
          >
            Practice Modes
          </Link>
          <Link
            to="/dashboard"
            className="text-sm font-medium text-gray-400 transition-colors duration-200 hover:text-white"
          >
            Analytics
          </Link>
          <Link
            to="/mock"
            className="text-sm font-medium text-gray-400 transition-colors duration-200 hover:text-white"
          >
            Simulator
          </Link>
          <Link
            to="/profile"
            className="text-sm font-medium text-gray-400 transition-colors duration-200 hover:text-white"
          >
            Workflow
          </Link>
        </div>

        {/* Right side Actions */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="hidden text-sm text-gray-400 sm:block">
                Hi, <span className="font-semibold text-white">{user.name}</span>
              </span>

              <button
                onClick={handleLogout}
                className="text-sm font-medium text-gray-400 transition-colors duration-200 hover:text-white"
              >
                Log out
              </button>

              <Link
                to="/dashboard"
                className="relative inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-all duration-200 hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98]"
              >
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-gray-400 transition-colors duration-200 hover:text-white"
              >
                Log in
              </Link>

              <Link
                to="/signup"
                className="relative inline-flex items-center justify-center rounded-full bg-gradient-to-r from-accent-purple to-accent-pink px-4.5 py-2 text-xs font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.25)] transition-all duration-200 hover:shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:scale-[1.03] active:scale-[0.98]"
              >
                Start Free
              </Link>
            </>
          )}
        </div>

      </nav>
    </header>
  );
}

export default Navbar;