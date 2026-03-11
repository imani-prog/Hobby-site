import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Photography" },
  { to: "/food", label: "Favourite Food" },
  { to: "/place", label: "Favourite Place" },
];

function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="bg-blue-900 px-8 py-3 flex items-center gap-8 shadow-md font-sans">
      <span className="text-white font-bold text-xl mr-auto">My Hobby Site</span>
      {navLinks.map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          className={`text-base pb-0.5 border-b-2 transition-colors ${
            pathname === to
              ? "text-amber-400 font-bold border-amber-400"
              : "text-white font-bold border-transparent"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

export default Navbar;