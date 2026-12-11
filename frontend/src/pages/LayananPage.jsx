import { Link } from "react-router-dom";
import { GraduationCap, ArrowRight } from "lucide-react";

import { publicService } from "../services/publicService";
import useFetch from "../hooks/useFetch";
import usePageMeta from "../hooks/usePageMeta";

function LayananPage() {
  usePageMeta(
    "Program Keahlian",
    "Daftar program keahlian SMK Muhammadiyah Delanggu.",
  );

  const { data, loading, error, refetch } = useFetch(publicService.getLayanan);

  if (loading) {
    return <p className="p-10 text-center">Memuat program keahlian...</p>;
  }

  if (error) {
    return (
      <div className="p-10 text-center">
        <p>Gagal memuat program keahlian.</p>

        <button
          onClick={refetch}
          className="mt-4 rounded bg-primary px-5 py-2 text-white"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Judul halaman */}
      <section className="mb-10">
        <h1 className="text-4xl font-bold">Program Keahlian</h1>

        <p className="mt-3 text-slate-600">
          Daftar program keahlian yang tersedia di SMK Muhammadiyah Delanggu.
        </p>

        <p className="mt-3 text-sm text-slate-500">
          Total: {data.length} program keahlian
        </p>
      </section>

      {/* Daftar program keahlian */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-xl border bg-white"
          >
            {item.gambar ? (
              <img
                src={item.gambar}
                alt={item.nama}
                loading="lazy"
                className="h-48 w-full object-cover"
              />
            ) : (
              <div className="flex h-48 items-center justify-center bg-slate-100">
                <GraduationCap size={65} className="text-primary" />
              </div>
            )}

            <div className="flex flex-1 flex-col p-6">
              <h2 className="mb-3 text-xl font-bold">{item.nama}</h2>

              <p className="mb-5 flex-1 text-slate-600">{item.ringkasan}</p>

              <Link
                to={`/layanan/${item.slug}`}
                className="flex items-center gap-2 font-medium text-primary"
              >
                Lihat Detail
                <ArrowRight size={18} />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {data.length === 0 && (
        <div className="rounded-lg border bg-white p-10 text-center">
          Belum ada program keahlian yang tersedia.
        </div>
      )}
    </div>
  );
}

export default LayananPage;
