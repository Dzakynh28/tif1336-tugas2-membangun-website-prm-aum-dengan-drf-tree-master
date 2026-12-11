import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import HomePage from "./pages/HomePage";
import ProfilPage from "./pages/ProfilPage";
import LayananPage from "./pages/LayananPage";
import DetailLayananPage from "./pages/DetailLayananPage";
import BeritaPage from "./pages/BeritaPage";
import DetailBeritaPage from "./pages/DetailBeritaPage";
import AgendaPage from "./pages/AgendaPage";
import KontakPage from "./pages/KontakPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Halaman publik */}

          <Route index element={<HomePage />} />

          <Route path="profil" element={<ProfilPage />} />

          <Route path="layanan" element={<LayananPage />} />

          <Route path="layanan/:slug" element={<DetailLayananPage />} />

          <Route path="berita" element={<BeritaPage />} />

          <Route path="berita/:slug" element={<DetailBeritaPage />} />

          <Route path="agenda" element={<AgendaPage />} />

          <Route path="kontak" element={<KontakPage />} />

          <Route path="masuk" element={<LoginPage />} />

          {/* Halaman khusus pengurus */}

          <Route element={<ProtectedRoute />}>
            <Route path="kelola" element={<DashboardPage />} />
          </Route>

          {/* Halaman tidak ditemukan */}

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
