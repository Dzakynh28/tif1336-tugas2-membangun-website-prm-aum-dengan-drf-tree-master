import { useNavigate } from "react-router-dom";
import { LayoutDashboard, LogOut, ShieldCheck } from "lucide-react";

import useAuth from "../hooks/useAuth";
import usePageMeta from "../hooks/usePageMeta";

function DashboardPage() {
  usePageMeta("Dashboard Pengurus", "Halaman pengelolaan website sekolah.");

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  function handleLogout() {
    logout();

    navigate("/masuk", {
      replace: true,
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <section className="rounded-xl border bg-white p-8">
        <LayoutDashboard size={45} className="mb-5 text-primary" />

        <h1 className="text-3xl font-bold">Dashboard Pengurus</h1>

        <p className="mt-4 text-lg">
          Selamat datang, {user?.username || "Pengurus"}!
        </p>

        <p className="mt-3 text-slate-500">
          Kamu berhasil masuk ke sistem pengelolaan website SMK Muhammadiyah
          Delanggu.
        </p>

        <div className="mt-6 flex items-center gap-3 rounded-lg bg-green-50 p-4 text-green-700">
          <ShieldCheck size={24} />

          <p>Sesi pengurus telah terautentikasi.</p>
        </div>

        <button
          onClick={handleLogout}
          className="mt-8 flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-white"
        >
          <LogOut size={20} />
          Keluar
        </button>
      </section>
    </div>
  );
}

export default DashboardPage;
