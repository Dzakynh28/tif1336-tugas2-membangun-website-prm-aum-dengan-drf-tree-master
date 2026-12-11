import { useEffect } from "react";
import { Construction } from "lucide-react";

function PlaceholderPage({ title }) {
  useEffect(() => {
    document.title = `${title} | SMK Muhammadiyah Delanggu`;
  }, [title]);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 text-center">
      <Construction size={60} className="mx-auto mb-6 text-primary" />

      <h1 className="mb-4 text-4xl font-bold text-primary-dark">{title}</h1>

      <p className="text-slate-500">Halaman ini sedang dalam pengembangan.</p>
    </section>
  );
}

export default PlaceholderPage;
