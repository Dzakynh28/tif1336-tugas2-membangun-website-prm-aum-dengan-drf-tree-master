import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  GraduationCap,
  Menu,
  X,
  LogIn,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

import useAuth from "../hooks/useAuth";

const menus = [
  { name: "Beranda", path: "/" },
  { name: "Profil", path: "/profil" },
  { name: "Program Keahlian", path: "/layanan" },
  { name: "Berita", path: "/berita" },
  { name: "Agenda", path: "/agenda" },
  { name: "Kontak", path: "/kontak" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, isAuthenticated, loading, logout } = useAuth();

  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setMenuOpen(false);

    navigate("/masuk", {
      replace: true,
    });
  }

  function navClass({ isActive }) {
    return `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-primary-light text-primary"
        : "text-slate-600 hover:bg-slate-100"
    }`;
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        {/* Logo sekolah */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
            <GraduationCap size={28} />
          </div>

          <div>
            <p className="text-sm font-bold text-primary">SMK Muhammadiyah</p>

            <p className="text-xs text-slate-500">Delanggu</p>
          </div>
        </Link>

        {/* Navigasi desktop */}
        <nav className="hidden items-center gap-1 xl:flex">
          {menus.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={navClass}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Autentikasi desktop */}
        <div className="hidden items-center gap-3 xl:flex">
          {!loading &&
            (isAuthenticated ? (
              <>
                <NavLink
                  to="/kelola"
                  className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-white"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </NavLink>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm text-red-600"
                >
                  <LogOut size={18} />
                  Keluar
                </button>
              </>
            ) : (
              <Link
                to="/masuk"
                className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-white"
              >
                <LogIn size={18} />
                Masuk
              </Link>
            ))}
        </div>

        {/* Tombol menu mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          className="rounded-lg p-2 text-slate-700 xl:hidden"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Navigasi mobile */}
      {menuOpen && (
        <div className="border-t bg-white px-6 py-5 xl:hidden">
          <nav className="flex flex-col gap-2">
            {menus.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={navClass}
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Autentikasi mobile */}
          {!loading && (
            <div className="mt-5 space-y-3 border-t pt-5">
              {isAuthenticated ? (
                <>
                  <p className="text-sm text-slate-500">
                    Login sebagai: {user?.username || "Pengurus"}
                  </p>

                  <Link
                    to="/kelola"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-white"
                  >
                    <LayoutDashboard size={20} />
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg border border-red-200 px-4 py-3 text-red-600"
                  >
                    <LogOut size={20} />
                    Keluar
                  </button>
                </>
              ) : (
                <Link
                  to="/masuk"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-white"
                >
                  <LogIn size={20} />
                  Masuk Pengurus
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default Navbar;
