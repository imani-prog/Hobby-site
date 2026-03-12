import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const navLinks = [
  { to: "/", label: "Photography" },
  { to: "/food", label: "Favourite Food" },
  { to: "/place", label: "Favourite Place" },
];

function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-900 shadow-md font-sans">
      {/* Top bar */}
      <div className="px-4 sm:px-8 py-3 flex items-center justify-between">
        <span className="text-white font-bold text-lg sm:text-xl">My Hobby Site</span>

        {/* Hamburger button — visible only on mobile */}
        <button
          className="sm:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        {/* Desktop links — hidden on mobile */}
        <div className="hidden sm:flex items-center gap-8">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`text-base pb-0.5 border-b-2 transition-colors ${
                pathname === to
                  ? "text-amber-400 font-bold border-amber-400"
                  : "text-white font-bold border-transparent hover:text-amber-200"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="sm:hidden bg-blue-800 px-4 pb-4 flex flex-col">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={`py-3 text-base border-b border-blue-700 last:border-b-0 ${
                pathname === to
                  ? "text-amber-400 font-bold"
                  : "text-white font-semibold"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;