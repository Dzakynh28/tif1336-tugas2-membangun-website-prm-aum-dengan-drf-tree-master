import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, MapPin, Phone, Mail } from "lucide-react";
import { publicService } from "../services/publicService";

function Footer() {
  const [profil, setProfil] = useState(null);
  const [tautan, setTautan] = useState([]);
  const [error, setError] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    let active = true;

    Promise.all([publicService.getProfil(), publicService.getTautan()])
      .then(([profilData, tautanData]) => {
        if (active) {
          setProfil(profilData);
          setTautan(tautanData);
        }
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <footer className="bg-primary-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <GraduationCap size={36} className="shrink-0" />

            <h2 className="text-lg font-bold">
              {profil?.nama || "SMK Muhammadiyah Delanggu"}
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-green-100">
            {profil?.tagline || "Website informasi pendidikan sekolah."}
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Navigasi</h3>

          <div className="flex flex-col gap-3 text-sm text-green-100">
            <Link to="/">Beranda</Link>
            <Link to="/profil">Profil Sekolah</Link>
            <Link to="/layanan">Program Keahlian</Link>
            <Link to="/berita">Berita Sekolah</Link>
            <Link to="/agenda">Agenda</Link>
            <Link to="/kontak">Kontak</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Kontak Sekolah</h3>

          <div className="space-y-4 text-sm text-green-100">
            {profil?.alamat && (
              <div className="flex items-start gap-3">
                <MapPin size={18} className="shrink-0" />
                <span>{profil.alamat}</span>
              </div>
            )}

            {profil?.telepon && (
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>{profil.telepon}</span>
              </div>
            )}

            {profil?.email && (
              <div className="flex items-center gap-3">
                <Mail size={18} className="shrink-0" />
                <span className="break-all">{profil.email}</span>
              </div>
            )}

            {error && <p>Informasi kontak belum dapat dimuat.</p>}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Tautan Terkait</h3>

          <div className="flex flex-col gap-3 text-sm text-green-100">
            {tautan.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {item.nama}
              </a>
            ))}

            <a
              href={`${apiUrl}docs/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Dokumentasi API
            </a>

            <a
              href={`${apiUrl}schema/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              OpenAPI Schema
            </a>

            <Link to="/masuk">Login Pengurus</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-green-800 px-6 py-5 text-center text-sm text-green-100">
        <p>© {new Date().getFullYear()} SMK Muhammadiyah Delanggu</p>

        <p className="mt-2 text-xs">
          Website ini merupakan proyek akademik TIF1336 dan bukan website resmi
          sekolah.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
