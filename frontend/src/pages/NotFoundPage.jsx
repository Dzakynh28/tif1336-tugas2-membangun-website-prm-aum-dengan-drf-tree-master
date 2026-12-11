import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function NotFoundPage() {
  useEffect(() => {
    document.title = '404 | Halaman Tidak Ditemukan'
  }, [])

  return (
    <section className="px-6 py-24 text-center">

      <h1 className="text-8xl font-bold text-primary">
        404
      </h1>

      <h2 className="mt-5 text-2xl font-bold">
        Halaman Tidak Ditemukan
      </h2>

      <p className="mt-3 text-slate-500">
        Halaman yang kamu cari tidak tersedia.
      </p>

      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-white"
      >
        <ArrowLeft size={18} />
        Kembali ke Beranda
      </Link>

    </section>
  )
}

export default NotFoundPage