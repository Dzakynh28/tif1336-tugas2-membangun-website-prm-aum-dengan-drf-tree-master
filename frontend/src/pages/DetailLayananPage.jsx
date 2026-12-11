import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, GraduationCap } from "lucide-react";

import { publicService } from "../services/publicService";
import useFetch from "../hooks/useFetch";
import usePageMeta from "../hooks/usePageMeta";

import NotFoundPage from "./NotFoundPage";

function DetailLayananPage() {
  const { slug } = useParams();

  const fetchLayanan = useCallback(
    () => publicService.getDetailLayanan(slug),
    [slug],
  );

  const { data, loading, error, refetch } = useFetch(fetchLayanan);

  usePageMeta(
    data?.nama || "Detail Program Keahlian",
    data?.ringkasan || "Informasi program keahlian sekolah.",
  );

  if (loading) {
    return (
      <p className="p-10 text-center">Memuat detail program keahlian...</p>
    );
  }

  if (error?.response?.status === 404) {
    return <NotFoundPage />;
  }

  if (error) {
    return (
      <div className="p-10 text-center">
        <p>Gagal memuat detail program keahlian.</p>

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
    <div className="mx-auto max-w-5xl px-6 py-10">
      {/* Tombol kembali */}
      <Link
        to="/layanan"
        className="mb-8 inline-flex items-center gap-2 text-primary"
      >
        <ArrowLeft size={20} />
        Kembali ke Program Keahlian
      </Link>

      <article>
        {/* Judul */}
        <h1 className="mb-4 text-4xl font-bold">{data.nama}</h1>

        <p className="mb-8 text-lg text-slate-600">{data.ringkasan}</p>

        {/* Gambar */}
        {data.gambar ? (
          <img
            src={data.gambar}
            alt={data.nama}
            className="mb-8 max-h-96 w-full rounded-xl object-cover"
          />
        ) : (
          <div className="mb-8 flex h-64 items-center justify-center rounded-xl bg-slate-100">
            <GraduationCap size={100} className="text-primary" />
          </div>
        )}

        {/* Deskripsi */}
        <section className="rounded-xl border bg-white p-6">
          <h2 className="mb-4 text-2xl font-bold">Tentang Program Keahlian</h2>

          <p className="whitespace-pre-line leading-relaxed">
            {data.deskripsi || "Deskripsi belum tersedia."}
          </p>
        </section>

        {/* Kontak */}
        <section className="mt-8 rounded-xl border bg-white p-6">
          <h2 className="mb-3 text-xl font-bold">Informasi Lebih Lanjut</h2>

          <p className="mb-5 text-slate-600">
            Hubungi pihak sekolah untuk mendapatkan informasi lebih lanjut
            mengenai program keahlian ini.
          </p>

          <Link
            to="/kontak"
            className="inline-block rounded bg-primary px-5 py-3 text-white"
          >
            Hubungi Sekolah
          </Link>
        </section>
      </article>
    </div>
  );
}

export default DetailLayananPage;
