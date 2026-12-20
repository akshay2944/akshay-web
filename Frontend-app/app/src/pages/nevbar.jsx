import { Link, NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `rounded-xl px-4 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-indigo-600 text-white shadow"
      : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
  }`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 px-4 py-3 shadow-sm backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <Link to="/" className="flex items-center gap-2 self-center sm:self-auto">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
            S
          </span>
          <span className="text-lg font-bold text-gray-900">My Store</span>
          <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
            Welcome
          </span>
        </Link>

        <div className="flex flex-wrap justify-center gap-2 rounded-2xl border border-gray-200 bg-white p-2 shadow-md">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/AllProductCards" className={linkClass}>
            Products
          </NavLink>

          <NavLink to="/ProductRegisterCard" className={linkClass}>
            Add product
          </NavLink>

          <NavLink to="/login" className={linkClass}>
            Login
          </NavLink>

          <NavLink to="/register" className={linkClass}>
            Register
          </NavLink>
        </div>
      </nav>
    </header>
  );
}