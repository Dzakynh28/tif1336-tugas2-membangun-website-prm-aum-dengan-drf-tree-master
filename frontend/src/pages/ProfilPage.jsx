import { UserRound } from "lucide-react";
import { publicService } from "../services/publicService";
import useFetch from "../hooks/useFetch";
import usePageMeta from "../hooks/usePageMeta";

async function getProfilData() {
  const [profil, pengurus] = await Promise.all([
    publicService.getProfil(),
    publicService.getPengurus(),
  ]);

  return { profil, pengurus };
}

function ProfilPage() {
  usePageMeta(
    "Profil Sekolah",
    "Profil, sejarah, visi, misi, dan pengurus SMK Muhammadiyah Delanggu.",
  );

  const { data, loading, error, refetch } = useFetch(getProfilData);

  if (loading) {
    return <p className="p-10 text-center">Memuat profil sekolah...</p>;
  }

  if (error) {
    return (
      <div className="p-10 text-center">
        <p>Gagal memuat profil sekolah.</p>

        <button
          onClick={refetch}
          className="mt-4 rounded bg-primary px-5 py-2 text-white"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  const { profil, pengurus } = data;

  const statistik = [1, 2, 3]
    .map((nomor) => ({
      label: profil[`statistik_${nomor}_label`],
      nilai: profil[`statistik_${nomor}_nilai`],
    }))
    .filter((item) => item.label && item.nilai);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-6 py-10">
      {/* Judul halaman */}
      <section>
        <h1 className="text-4xl font-bold">Profil Sekolah</h1>

        <p className="mt-3 text-slate-600">
          Mengenal lebih dekat {profil.nama}
        </p>
      </section>

      {/* Foto sekolah */}
      {profil.gambar_hero && (
        <img
          src={profil.gambar_hero}
          alt={profil.nama}
          className="max-h-96 w-full rounded-xl object-cover"
        />
      )}

      {/* Identitas sekolah */}
      <section className="rounded-lg border bg-white p-6">
        <h2 className="mb-5 text-2xl font-bold">Identitas Sekolah</h2>

        <dl className="grid gap-5 md:grid-cols-2">
          <div>
            <dt className="font-semibold">Nama Sekolah</dt>
            <dd>{profil.nama}</dd>
          </div>

          <div>
            <dt className="font-semibold">Nama Singkat</dt>
            <dd>{profil.nama_singkat || "-"}</dd>
          </div>

          <div>
            <dt className="font-semibold">Jenis AUM</dt>
            <dd>{profil.jenis_display || profil.jenis}</dd>
          </div>

          <div>
            <dt className="font-semibold">Organisasi Induk</dt>
            <dd>{profil.organisasi_induk || "-"}</dd>
          </div>

          <div>
            <dt className="font-semibold">Alamat</dt>
            <dd>{profil.alamat || "-"}</dd>
          </div>

          <div>
            <dt className="font-semibold">Telepon</dt>
            <dd>{profil.telepon || "-"}</dd>
          </div>

          <div>
            <dt className="font-semibold">Email</dt>
            <dd>{profil.email || "-"}</dd>
          </div>

          <div>
            <dt className="font-semibold">Jam Layanan</dt>
            <dd>{profil.jam_layanan || "-"}</dd>
          </div>
        </dl>
      </section>

      {/* Tentang sekolah */}
      <section>
        <h2 className="mb-4 text-2xl font-bold">Tentang Sekolah</h2>

        <p className="whitespace-pre-line leading-relaxed">
          {profil.tentang || "Informasi belum tersedia."}
        </p>
      </section>

      {/* Sejarah */}
      <section>
        <h2 className="mb-4 text-2xl font-bold">Sejarah Sekolah</h2>

        <p className="whitespace-pre-line leading-relaxed">
          {profil.sejarah || "Informasi belum tersedia."}
        </p>
      </section>

      {/* Visi dan misi */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border bg-white p-6">
          <h2 className="mb-4 text-2xl font-bold">Visi</h2>

          <p className="whitespace-pre-line leading-relaxed">
            {profil.visi || "Visi belum tersedia."}
          </p>
        </div>

        <div className="rounded-lg border bg-white p-6">
          <h2 className="mb-4 text-2xl font-bold">Misi</h2>

          <p className="whitespace-pre-line leading-relaxed">
            {profil.misi || "Misi belum tersedia."}
          </p>
        </div>
      </section>

      {/* Statistik */}
      {statistik.length > 0 && (
        <section>
          <h2 className="mb-6 text-2xl font-bold">Statistik Sekolah</h2>

          <div className="grid gap-5 md:grid-cols-3">
            {statistik.map((item, index) => (
              <div
                key={index}
                className="rounded-lg border bg-white p-6 text-center"
              >
                <p className="text-4xl font-bold text-primary">{item.nilai}</p>

                <p className="mt-2">{item.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Pengurus */}
      <section>
        <h2 className="mb-6 text-2xl font-bold">Pengurus Sekolah</h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {pengurus.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border bg-white p-6 text-center"
            >
              {item.foto ? (
                <img
                  src={item.foto}
                  alt={item.nama}
                  className="mx-auto mb-4 h-32 w-32 rounded-full object-cover"
                />
              ) : (
                <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-slate-100">
                  <UserRound size={60} className="text-slate-400" />
                </div>
              )}

              <h3 className="text-lg font-bold">{item.nama}</h3>

              <p className="mt-2 text-primary">{item.jabatan}</p>

              {item.periode && (
                <p className="mt-2 text-sm text-slate-500">
                  Periode: {item.periode}
                </p>
              )}
            </article>
          ))}
        </div>

        {pengurus.length === 0 && <p>Belum ada data pengurus sekolah.</p>}
      </section>
    </div>
  );
}

export default ProfilPage;
