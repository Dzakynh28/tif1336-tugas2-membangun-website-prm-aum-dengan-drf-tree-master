import { useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  Newspaper,
  CalendarDays,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { publicService } from "../services/publicService";
import useFetch from "../hooks/useFetch";
import usePageMeta from "../hooks/usePageMeta";
import { formatDate } from "../utils/formatDate";

function BeritaPage() {
  usePageMeta(
    "Berita Sekolah",
    "Berita terbaru dan informasi kegiatan SMK Muhammadiyah Delanggu.",
  );

  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") || "";

  const rawPage = Number(searchParams.get("page") || 1);

  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const fetchBerita = useCallback(
    () => publicService.getBerita(page, search),
    [page, search],
  );

  const { data, loading, error, refetch } = useFetch(fetchBerita);

  function handleSearch(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const keyword = String(formData.get("search") || "").trim();

    const params = new URLSearchParams();

    if (keyword) {
      params.set("search", keyword);
    }

    params.set("page", "1");

    setSearchParams(params);
  }

  function changePage(newPage) {
    const params = new URLSearchParams(searchParams);

    params.set("page", String(newPage));

    setSearchParams(params);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  const berita = data?.results || [];
  const totalPages = Math.ceil((data?.count || 0) / 6);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Judul halaman */}
      <section className="mb-8">
        <h1 className="text-4xl font-bold">Berita Sekolah</h1>

        <p className="mt-3 text-slate-600">
          Informasi terbaru dan kegiatan SMK Muhammadiyah Delanggu.
        </p>
      </section>

      {/* Pencarian */}
      <form onSubmit={handleSearch} className="mb-8 flex flex-wrap gap-3">
        <input
          key={search}
          type="search"
          name="search"
          aria-label="Cari berita"
          defaultValue={search}
          placeholder="Cari berita sekolah..."
          className="min-w-0 flex-1 rounded-lg border bg-white px-4 py-3 outline-none focus:border-primary"
        />

        <button
          type="submit"
          className="flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-white"
        >
          <Search size={20} />
          Cari
        </button>

        {search && (
          <Link to="/berita" className="rounded-lg border bg-white px-5 py-3">
            Reset
          </Link>
        )}
      </form>

      {/* Loading */}
      {loading && (
        <p role="status" className="p-10 text-center">
          Memuat berita...
        </p>
      )}

      {/* Error */}
      {!loading && error && (
        <div role="alert" className="p-10 text-center">
          <p>
            {error.response?.status === 404
              ? "Halaman berita tidak ditemukan."
              : "Gagal memuat berita."}
          </p>

          <button
            onClick={refetch}
            className="mt-4 rounded bg-primary px-5 py-2 text-white"
          >
            Coba Lagi
          </button>

          <button
            onClick={() => changePage(1)}
            className="ml-3 mt-4 rounded border px-5 py-2"
          >
            Halaman Pertama
          </button>
        </div>
      )}

      {/* Daftar berita */}
      {!loading && !error && data && (
        <>
          <p className="mb-6 text-sm text-slate-500">
            {search
              ? `Hasil pencarian "${search}": ${data.count} berita`
              : `Total ${data.count} berita`}
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {berita.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl border bg-white"
              >
                {item.gambar_sampul ? (
                  <img
                    src={item.gambar_sampul}
                    alt={item.judul}
                    loading="lazy"
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-slate-100">
                    <Newspaper size={65} className="text-primary" />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-3 flex items-center gap-2 text-sm text-slate-500">
                    <CalendarDays size={16} />
                    {formatDate(item.tanggal_terbit)}
                  </p>

                  <h2 className="mb-3 text-xl font-bold">{item.judul}</h2>

                  <p className="mb-5 flex-1 text-slate-600">{item.ringkasan}</p>

                  <Link
                    to={`/berita/${item.slug}`}
                    className="flex items-center gap-2 font-medium text-primary"
                  >
                    Baca Selengkapnya
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Data kosong */}
          {berita.length === 0 && (
            <div className="rounded-lg border bg-white p-12 text-center">
              <Newspaper size={50} className="mx-auto mb-4 text-slate-400" />

              <h2 className="text-xl font-bold">Berita Tidak Ditemukan</h2>

              <p className="mt-3 text-slate-500">
                {search
                  ? "Coba gunakan kata kunci lainnya."
                  : "Belum ada berita yang diterbitkan."}
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Navigasi halaman berita"
              className="mt-10 flex flex-wrap items-center justify-center gap-3"
            >
              <button
                onClick={() => changePage(page - 1)}
                disabled={!data.previous}
                className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2 disabled:opacity-40"
              >
                <ChevronLeft size={18} />
                Sebelumnya
              </button>

              <span className="rounded-lg bg-primary px-4 py-2 text-white">
                {page} / {totalPages}
              </span>

              <button
                onClick={() => changePage(page + 1)}
                disabled={!data.next}
                className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2 disabled:opacity-40"
              >
                Selanjutnya
                <ChevronRight size={18} />
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}

export default BeritaPage;
