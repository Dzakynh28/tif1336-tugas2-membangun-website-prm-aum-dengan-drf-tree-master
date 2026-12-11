import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import { publicService } from "../services/publicService";
import useFetch from "../hooks/useFetch";
import usePageMeta from "../hooks/usePageMeta";

const initialForm = {
  nama: "",
  email: "",
  subjek: "",
  pesan: "",
};

function KontakPage() {
  usePageMeta(
    "Kontak Sekolah",
    "Informasi kontak dan formulir pesan SMK Muhammadiyah Delanggu.",
  );

  const {
    data: profil,
    loading,
    error,
    refetch,
  } = useFetch(publicService.getProfil);

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }));

    setSuccess("");
    setSubmitError("");
  }

  function validateForm() {
    const validationErrors = {};

    if (form.nama.trim().length < 3) {
      validationErrors.nama = "Nama minimal 3 karakter.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      validationErrors.email = "Masukkan alamat email yang valid.";
    }

    if (form.subjek.trim().length < 5) {
      validationErrors.subjek = "Subjek minimal 5 karakter.";
    }

    if (form.pesan.trim().length < 20) {
      validationErrors.pesan = "Pesan minimal 20 karakter.";
    } else if (form.pesan.trim().length > 2000) {
      validationErrors.pesan = "Pesan maksimal 2000 karakter.";
    }

    setErrors(validationErrors);

    return Object.keys(validationErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (sending) return;

    setSuccess("");
    setSubmitError("");

    if (!validateForm()) return;

    setSending(true);

    try {
      const payload = {
        nama: form.nama.trim(),
        email: form.email.trim(),
        subjek: form.subjek.trim(),
        pesan: form.pesan.trim(),
      };

      await publicService.kirimPesan(payload);

      setSuccess(
        "Pesan berhasil dikirim. Terima kasih telah menghubungi kami.",
      );

      setForm({ ...initialForm });
      setErrors({});
    } catch (err) {
      const status = err.response?.status;
      const responseData = err.response?.data;

      if (status === 400 && responseData) {
        const backendErrors = {};

        Object.keys(initialForm).forEach((field) => {
          const value = responseData[field];

          if (value) {
            backendErrors[field] = Array.isArray(value)
              ? value.join(" ")
              : String(value);
          }
        });

        setErrors(backendErrors);

        setSubmitError("Periksa kembali data yang kamu masukkan.");
      } else if (status === 429) {
        setSubmitError(
          "Batas pengiriman pesan tercapai. Maksimal 5 pesan per jam. Silakan coba lagi nanti.",
        );
      } else {
        setSubmitError(
          "Gagal mengirim pesan. Periksa koneksi dan coba kembali.",
        );
      }
    } finally {
      setSending(false);
    }
  }

  function inputClass(name) {
    return `w-full rounded-lg border bg-white px-4 py-3 outline-none focus:border-primary ${
      errors[name] ? "border-red-500" : "border-slate-300"
    }`;
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Judul halaman */}
      <section className="mb-10">
        <h1 className="text-4xl font-bold">Kontak Sekolah</h1>

        <p className="mt-3 text-slate-600">
          Hubungi SMK Muhammadiyah Delanggu untuk mendapatkan informasi lebih
          lanjut.
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Informasi kontak */}
        <section className="rounded-xl border bg-white p-6">
          <h2 className="mb-6 text-2xl font-bold">Informasi Kontak</h2>

          {loading && <p role="status">Memuat informasi kontak...</p>}

          {error && (
            <div role="alert">
              <p>Gagal memuat informasi kontak.</p>

              <button
                onClick={refetch}
                className="mt-3 rounded bg-primary px-4 py-2 text-white"
              >
                Coba Lagi
              </button>
            </div>
          )}

          {!loading && !error && profil && (
            <div className="space-y-6">
              {/* Alamat */}
              <div className="flex gap-4">
                <MapPin size={26} className="shrink-0 text-primary" />

                <div>
                  <h3 className="font-bold">Alamat</h3>

                  <p className="mt-1 text-slate-600">
                    {profil.alamat || "Belum tersedia"}
                  </p>
                </div>
              </div>

              {/* Telepon */}
              <div className="flex gap-4">
                <Phone size={26} className="shrink-0 text-primary" />

                <div>
                  <h3 className="font-bold">Telepon</h3>

                  {profil.telepon ? (
                    <a href={`tel:${profil.telepon}`} className="text-primary">
                      {profil.telepon}
                    </a>
                  ) : (
                    <p>Belum tersedia</p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <Mail size={26} className="shrink-0 text-primary" />

                <div className="min-w-0">
                  <h3 className="font-bold">Email</h3>

                  {profil.email ? (
                    <a
                      href={`mailto:${profil.email}`}
                      className="break-all text-primary"
                    >
                      {profil.email}
                    </a>
                  ) : (
                    <p>Belum tersedia</p>
                  )}
                </div>
              </div>

              {/* Jam layanan */}
              <div className="flex gap-4">
                <Clock size={26} className="shrink-0 text-primary" />

                <div>
                  <h3 className="font-bold">Jam Layanan</h3>

                  <p className="whitespace-pre-line text-slate-600">
                    {profil.jam_layanan || "Belum tersedia"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Formulir pesan */}
        <section className="rounded-xl border bg-white p-6">
          <h2 className="mb-3 text-2xl font-bold">Kirim Pesan</h2>

          <p className="mb-6 text-slate-500">
            Silakan isi formulir berikut untuk menyampaikan pertanyaan atau
            informasi.
          </p>

          {/* Notifikasi berhasil */}
          {success && (
            <div
              role="status"
              className="mb-5 flex gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700"
            >
              <CheckCircle size={22} className="shrink-0" />

              <p>{success}</p>
            </div>
          )}

          {/* Notifikasi gagal */}
          {submitError && (
            <div
              role="alert"
              className="mb-5 flex gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700"
            >
              <AlertCircle size={22} className="shrink-0" />

              <p>{submitError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Nama */}
            <div>
              <label htmlFor="nama" className="mb-2 block font-medium">
                Nama Lengkap *
              </label>

              <input
                id="nama"
                name="nama"
                type="text"
                value={form.nama}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap"
                autoComplete="name"
                maxLength={150}
                required
                disabled={sending}
                aria-invalid={Boolean(errors.nama)}
                className={inputClass("nama")}
              />

              {errors.nama && (
                <p className="mt-1 text-sm text-red-600">{errors.nama}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-2 block font-medium">
                Email *
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="nama@email.com"
                autoComplete="email"
                maxLength={254}
                required
                disabled={sending}
                aria-invalid={Boolean(errors.email)}
                className={inputClass("email")}
              />

              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            {/* Subjek */}
            <div>
              <label htmlFor="subjek" className="mb-2 block font-medium">
                Subjek *
              </label>

              <input
                id="subjek"
                name="subjek"
                type="text"
                value={form.subjek}
                onChange={handleChange}
                placeholder="Subjek pesan"
                maxLength={200}
                required
                disabled={sending}
                aria-invalid={Boolean(errors.subjek)}
                className={inputClass("subjek")}
              />

              {errors.subjek && (
                <p className="mt-1 text-sm text-red-600">{errors.subjek}</p>
              )}
            </div>

            {/* Pesan */}
            <div>
              <label htmlFor="pesan" className="mb-2 block font-medium">
                Pesan *
              </label>

              <textarea
                id="pesan"
                name="pesan"
                rows={6}
                value={form.pesan}
                onChange={handleChange}
                placeholder="Tuliskan pesan kamu..."
                maxLength={2000}
                required
                disabled={sending}
                aria-invalid={Boolean(errors.pesan)}
                className={inputClass("pesan")}
              />

              <p className="mt-1 text-right text-xs text-slate-500">
                {form.pesan.length}/2000 karakter
              </p>

              {errors.pesan && (
                <p className="mt-1 text-sm text-red-600">{errors.pesan}</p>
              )}
            </div>

            <p className="text-xs text-slate-500">
              Nama, email, dan pesan akan disimpan untuk keperluan menanggapi
              pertanyaan.
            </p>

            {/* Tombol kirim */}
            <button
              type="submit"
              disabled={sending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-medium text-white disabled:opacity-50"
            >
              {sending ? (
                <>
                  <LoaderCircle size={20} className="animate-spin" />
                  Mengirim Pesan...
                </>
              ) : (
                <>
                  <Send size={20} />
                  Kirim Pesan
                </>
              )}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default KontakPage;
