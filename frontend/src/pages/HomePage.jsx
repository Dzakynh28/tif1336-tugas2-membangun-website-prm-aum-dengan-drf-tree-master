import { Link } from "react-router-dom";
import { publicService } from "../services/publicService";
import useFetch from "../hooks/useFetch";
import usePageMeta from "../hooks/usePageMeta";
import { formatDate, formatDateTime } from "../utils/formatDate";

async function getHomeData() {
  const [profil, layanan, berita, agenda] = await Promise.all([
    publicService.getProfil(),
    publicService.getLayanan(),
    publicService.getBerita(),
    publicService.getAgenda("akan-datang"),
  ]);

  return {
    profil,
    layanan,
    berita: berita.results,
    agenda,
  };
}

function HomePage() {
  usePageMeta(
    "Beranda",
    "Informasi profil, program keahlian, berita, dan agenda SMK Muhammadiyah Delanggu.",
  );

  const { data, loading, error, refetch } = useFetch(getHomeData);

  if (loading) {
    return <p className="p-10 text-center">Memuat data sekolah...</p>;
  }

  if (error) {
    return (
      <div className="p-10 text-center">
        <p>Gagal mengambil data dari server.</p>

        <button
          onClick={refetch}
          className="mt-4 rounded bg-primary px-4 py-2 text-white"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  const { profil, layanan, berita, agenda } = data;

  const statistik = [1, 2, 3]
    .map((nomor) => ({
      label: profil[`statistik_${nomor}_label`],
      nilai: profil[`statistik_${nomor}_nilai`],
    }))
    .filter((item) => item.label && item.nilai);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-6 py-10">
      {/* Hero */}
      <section>
        <h1 className="text-4xl font-bold">{profil.nama}</h1>

        <p className="mt-3 text-lg">{profil.tagline}</p>

        {profil.gambar_hero && (
          <img
            src={profil.gambar_hero}
            alt={profil.nama}
            className="mt-6 max-h-96 w-full rounded-xl object-cover"
          />
        )}

        <div className="mt-5 flex gap-4">
          <Link
            to="/profil"
            className="rounded bg-primary px-5 py-3 text-white"
          >
            Profil Sekolah
          </Link>

          <Link to="/kontak" className="rounded border px-5 py-3">
            Hubungi Kami
          </Link>
        </div>
      </section>

      {/* Statistik */}
      <section className="grid gap-4 md:grid-cols-3">
        {statistik.map((item, index) => (
          <div
            key={index}
            className="rounded-lg border bg-white p-6 text-center"
          >
            <p className="text-3xl font-bold text-primary">{item.nilai}</p>

            <p>{item.label}</p>
          </div>
        ))}
      </section>

      {/* Tentang sekolah */}
      <section>
        <h2 className="mb-4 text-2xl font-bold">Tentang Sekolah</h2>

        <p className="whitespace-pre-line">{profil.tentang}</p>

        <Link to="/profil" className="mt-4 inline-block text-primary">
          Selengkapnya →
        </Link>
      </section>

      {/* Program keahlian */}
      <section>
        <h2 className="mb-6 text-2xl font-bold">Program Keahlian</h2>

        <div className="grid gap-5 md:grid-cols-3">
          {layanan.map((item) => (
            <article key={item.id} className="rounded-lg border bg-white p-5">
              {item.gambar && (
                <img
                  src={item.gambar}
                  alt={item.nama}
                  className="mb-4 h-40 w-full rounded object-cover"
                />
              )}

              <h3 className="text-lg font-bold">{item.nama}</h3>

              <p className="my-3 text-slate-600">{item.ringkasan}</p>

              <Link to={`/layanan/${item.slug}`} className="text-primary">
                Selengkapnya →
              </Link>
            </article>
          ))}
        </div>

        {layanan.length === 0 && <p>Belum ada program keahlian.</p>}
      </section>

      {/* Berita terbaru */}
      <section>
        <h2 className="mb-6 text-2xl font-bold">Berita Terbaru</h2>

        <div className="grid gap-5 md:grid-cols-3">
          {berita.slice(0, 3).map((item) => (
            <article key={item.id} className="rounded-lg border bg-white p-5">
              {item.gambar_sampul && (
                <img
                  src={item.gambar_sampul}
                  alt={item.judul}
                  className="mb-4 h-40 w-full rounded object-cover"
                />
              )}

              <p className="text-sm text-slate-500">
                {formatDate(item.tanggal_terbit)}
              </p>

              <h3 className="my-2 text-lg font-bold">{item.judul}</h3>

              <p className="mb-3">{item.ringkasan}</p>

              <Link to={`/berita/${item.slug}`} className="text-primary">
                Baca Selengkapnya →
              </Link>
            </article>
          ))}
        </div>

        {berita.length === 0 && <p>Belum ada berita terbaru.</p>}

        <Link to="/berita" className="mt-5 inline-block text-primary">
          Lihat Semua Berita →
        </Link>
      </section>

      {/* Agenda */}
      <section>
        <h2 className="mb-6 text-2xl font-bold">Agenda Mendatang</h2>

        <div className="space-y-4">
          {agenda.slice(0, 3).map((item) => (
            <article key={item.id} className="rounded-lg border bg-white p-5">
              <h3 className="font-bold">{item.nama_kegiatan}</h3>

              <p>{formatDateTime(item.waktu_mulai)}</p>

              <p>{item.tempat}</p>
              <p>{item.keterangan}</p>
            </article>
          ))}
        </div>

        {agenda.length === 0 && (
          <p className="text-slate-500">Belum ada agenda mendatang.</p>
        )}

        <Link to="/agenda" className="mt-5 inline-block text-primary">
          Lihat Semua Agenda →
        </Link>
      </section>
    </div>
  );
}

export default HomePage;
