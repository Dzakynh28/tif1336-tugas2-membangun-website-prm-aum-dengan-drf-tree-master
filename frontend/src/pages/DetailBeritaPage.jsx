import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Newspaper } from "lucide-react";

import { publicService } from "../services/publicService";
import useFetch from "../hooks/useFetch";
import usePageMeta from "../hooks/usePageMeta";
import { formatDate } from "../utils/formatDate";

import NotFoundPage from "./NotFoundPage";

function DetailBeritaPage() {
  const { slug } = useParams();

  const fetchBerita = useCallback(
    () => publicService.getDetailBerita(slug),
    [slug],
  );

  const { data, loading, error, refetch } = useFetch(fetchBerita);

  usePageMeta(
    error?.response?.status === 404
      ? "404 - Berita Tidak Ditemukan"
      : data?.judul || "Detail Berita",
    data?.ringkasan || "Informasi berita sekolah.",
  );

  if (loading) {
    return (
      <p role="status" className="p-10 text-center">
        Memuat detail berita...
      </p>
    );
  }

  if (error?.response?.status === 404) {
    return <NotFoundPage />;
  }

  if (error) {
    return (
      <div role="alert" className="p-10 text-center">
        <p>Gagal memuat detail berita.</p>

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
      {/* Kembali */}
      <Link
        to="/berita"
        className="mb-8 inline-flex items-center gap-2 text-primary"
      >
        <ArrowLeft size={20} />
        Kembali ke Daftar Berita
      </Link>

      <article>
        {/* Kategori */}
        <span className="mb-4 inline-block rounded-full bg-primary-light px-4 py-2 text-sm font-medium text-primary-dark">
          Berita Sekolah
        </span>

        {/* Judul */}
        <h1 className="mb-5 text-3xl font-bold md:text-4xl">{data.judul}</h1>

        {/* Tanggal */}
        <p className="mb-6 flex items-center gap-2 text-slate-500">
          <CalendarDays size={18} />
          {formatDate(data.tanggal_terbit)}
        </p>

        {/* Gambar sampul */}
        {data.gambar_sampul ? (
          <img
            src={data.gambar_sampul}
            alt={data.judul}
            className="mb-8 max-h-[500px] w-full rounded-xl object-cover"
          />
        ) : (
          <div className="mb-8 flex h-64 items-center justify-center rounded-xl bg-slate-100">
            <Newspaper size={100} className="text-primary" />
          </div>
        )}

        {/* Ringkasan */}
        <p className="mb-8 border-l-4 border-primary pl-5 text-lg font-medium leading-relaxed text-slate-600">
          {data.ringkasan}
        </p>

        {/* Isi berita */}
        <div className="rounded-xl border bg-white p-6 md:p-8">
          <div className="whitespace-pre-wrap break-words leading-relaxed">
            {data.isi}
          </div>
        </div>
      </article>

      <div className="mt-10 border-t pt-6">
        <Link
          to="/berita"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-white"
        >
          <ArrowLeft size={18} />
          Lihat Berita Lainnya
        </Link>
      </div>
    </div>
  );
}

export default DetailBeritaPage;
