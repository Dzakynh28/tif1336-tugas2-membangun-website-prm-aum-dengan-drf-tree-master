import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  LogIn,
  LoaderCircle,
  AlertCircle,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

import useAuth from "../hooks/useAuth";
import usePageMeta from "../hooks/usePageMeta";

function LoginPage() {
  usePageMeta(
    "Login Pengurus",
    "Halaman login pengurus SMK Muhammadiyah Delanggu.",
  );

  const navigate = useNavigate();

  const { login, isAuthenticated, loading } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    setError("");

    if (!username.trim() || !password) {
      setError("Username dan password wajib diisi.");
      return;
    }

    setSubmitting(true);

    try {
      await login(username.trim(), password);

      navigate("/kelola", {
        replace: true,
      });
    } catch (err) {
      const status = err.response?.status;

      if (status === 401) {
        setError("Username atau password salah.");
      } else if (status === 403) {
        setError("Akun ini tidak memiliki izin sebagai pengurus.");
      } else if (status === 429) {
        setError("Terlalu banyak percobaan login. Silakan coba lagi nanti.");
      } else {
        setError("Login gagal. Pastikan server backend berjalan.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="p-12 text-center">
        <LoaderCircle
          size={32}
          className="mx-auto mb-3 animate-spin text-primary"
        />
        <p>Memeriksa sesi login...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/kelola" replace />;
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 py-12">
      <section className="w-full max-w-md rounded-xl border bg-white p-8 shadow-sm">
        {/* Judul login */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary-light">
            <ShieldCheck size={42} className="text-primary" />
          </div>

          <h1 className="text-3xl font-bold">Login Pengurus</h1>

          <p className="mt-3 text-sm text-slate-500">
            SMK Muhammadiyah Delanggu
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Masuk untuk mengelola website sekolah.
          </p>
        </div>

        {/* Notifikasi error */}
        {error && (
          <div
            role="alert"
            className="mb-6 flex gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={20} className="shrink-0" />

            <p>{error}</p>
          </div>
        )}

        {/* Form login */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Username */}
          <div>
            <label htmlFor="username" className="mb-2 block font-medium">
              Username
            </label>

            <div className="relative">
              <UserRound
                size={20}
                className="absolute left-3 top-3.5 text-slate-400"
              />

              <input
                id="username"
                name="username"
                type="text"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  setError("");
                }}
                placeholder="Masukkan username"
                autoComplete="username"
                required
                disabled={submitting}
                className="w-full rounded-lg border py-3 pl-11 pr-4 outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="mb-2 block font-medium">
              Password
            </label>

            <div className="relative">
              <LockKeyhole
                size={20}
                className="absolute left-3 top-3.5 text-slate-400"
              />

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
                placeholder="Masukkan password"
                autoComplete="current-password"
                required
                disabled={submitting}
                className="w-full rounded-lg border py-3 pl-11 pr-12 outline-none focus:border-primary"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? "Sembunyikan password" : "Tampilkan password"
                }
                className="absolute right-3 top-3.5 text-slate-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Tombol login */}
          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-medium text-white disabled:opacity-50"
          >
            {submitting ? (
              <>
                <LoaderCircle size={20} className="animate-spin" />
                Sedang Masuk...
              </>
            ) : (
              <>
                <LogIn size={20} />
                Masuk
              </>
            )}
          </button>
        </form>

        {/* Informasi */}
        <div className="mt-6 border-t pt-5 text-center">
          <p className="mb-5 text-xs text-slate-500">
            Halaman ini hanya diperuntukkan bagi pengurus yang memiliki izin
            akses.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-primary"
          >
            <ArrowLeft size={16} />
            Kembali ke Beranda
          </Link>
        </div>
      </section>
    </div>
  );
}

export default LoginPage;
