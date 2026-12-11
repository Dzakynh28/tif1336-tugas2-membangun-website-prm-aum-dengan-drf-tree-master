import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  MapPin,
  CalendarCheck,
  CalendarClock,
} from "lucide-react";

import { publicService } from "../services/publicService";
import useFetch from "../hooks/useFetch";
import usePageMeta from "../hooks/usePageMeta";
import { formatDateTime } from "../utils/formatDate";

const filters = [
  {
    label: "Semua Agenda",
    value: "",
  },
  {
    label: "Akan Datang",
    value: "akan-datang",
  },
  {
    label: "Selesai",
    value: "selesai",
  },
];

function AgendaPage() {
  usePageMeta(
    "Agenda Sekolah",
    "Jadwal kegiatan dan agenda SMK Muhammadiyah Delanggu.",
  );

  const [searchParams, setSearchParams] = useSearchParams();

  const rawWaktu = searchParams.get("waktu") || "";

  const waktu = filters.some((item) => item.value === rawWaktu) ? rawWaktu : "";

  const fetchAgenda = useCallback(
    () => publicService.getAgenda(waktu),
    [waktu],
  );

  const { data, loading, error, refetch } = useFetch(fetchAgenda);

  function handleFilter(value) {
    const params = new URLSearchParams();

    if (value) {
      params.set("waktu", value);
    }

    setSearchParams(params);
  }

  const agenda = data || [];

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Judul halaman */}
      <section className="mb-8">
        <h1 className="text-4xl font-bold">Agenda Sekolah</h1>

        <p className="mt-3 text-slate-600">
          Informasi jadwal kegiatan SMK Muhammadiyah Delanggu.
        </p>
      </section>

      {/* Filter agenda */}
      <div className="mb-8 flex flex-wrap gap-3">
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => handleFilter(item.value)}
            aria-pressed={waktu === item.value}
            className={`rounded-lg border px-5 py-3 font-medium ${
              waktu === item.value
                ? "border-primary bg-primary text-white"
                : "bg-white text-slate-600"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <p role="status" className="p-10 text-center">
          Memuat agenda sekolah...
        </p>
      )}

      {/* Error */}
      {!loading && error && (
        <div role="alert" className="p-10 text-center">
          <p>Gagal memuat agenda sekolah.</p>

          <button
            onClick={refetch}
            className="mt-4 rounded bg-primary px-5 py-2 text-white"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* Daftar agenda */}
      {!loading && !error && data && (
        <>
          <p className="mb-6 text-sm text-slate-500">
            Total: {agenda.length} agenda
          </p>

          <div className="space-y-5">
            {agenda.map((item) => {
              const selesai = new Date(item.waktu_mulai).getTime() < Date.now();

              return (
                <article
                  key={item.id}
                  className="rounded-xl border bg-white p-6"
                >
                  <div className="flex flex-col gap-5 sm:flex-row">
                    {/* Ikon agenda */}
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-primary-light">
                      <CalendarDays size={40} className="text-primary" />
                    </div>

                    {/* Informasi agenda */}
                    <div className="flex-1">
                      {/* Status agenda */}
                      <span
                        className={`mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
                          selesai
                            ? "bg-slate-100 text-slate-600"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {selesai ? (
                          <CalendarCheck size={15} />
                        ) : (
                          <CalendarClock size={15} />
                        )}

                        {selesai ? "Selesai" : "Akan Datang"}
                      </span>

                      {/* Nama kegiatan */}
                      <h2 className="mb-4 text-xl font-bold">
                        {item.nama_kegiatan}
                      </h2>

                      {/* Tanggal dan waktu */}
                      <p className="mb-2 flex items-center gap-2 text-slate-600">
                        <Clock size={18} />

                        {formatDateTime(item.waktu_mulai)}
                      </p>

                      {/* Lokasi */}
                      <p className="mb-4 flex items-center gap-2 text-slate-600">
                        <MapPin size={18} />

                        {item.tempat}
                      </p>

                      {/* Keterangan */}
                      {item.keterangan && (
                        <p className="whitespace-pre-line leading-relaxed text-slate-600">
                          {item.keterangan}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Data kosong */}
          {agenda.length === 0 && (
            <div className="rounded-xl border bg-white p-12 text-center">
              <CalendarDays size={60} className="mx-auto mb-4 text-slate-400" />

              <h2 className="mb-3 text-xl font-bold">Belum Ada Agenda</h2>

              <p className="text-slate-500">
                {waktu === "akan-datang"
                  ? "Belum ada agenda yang akan datang."
                  : waktu === "selesai"
                    ? "Belum ada agenda yang telah selesai."
                    : "Belum ada agenda sekolah yang tersedia."}
              </p>

              {waktu && (
                <button
                  onClick={() => handleFilter("")}
                  className="mt-5 rounded-lg bg-primary px-5 py-3 text-white"
                >
                  Lihat Semua Agenda
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default AgendaPage;
