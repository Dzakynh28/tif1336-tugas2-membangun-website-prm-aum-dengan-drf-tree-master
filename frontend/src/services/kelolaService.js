import api from "./api";

export const kelolaService = {
  // ==========================
  // KELOLA BERITA
  // ==========================

  async getBerita(search = "") {
    const response = await api.get("kelola/berita/", {
      params: search ? { search } : {},
    });

    return response.data;
  },

  async getDetailBerita(id) {
    const response = await api.get(`kelola/berita/${id}/`);

    return response.data;
  },

  async tambahBerita(data) {
    const response = await api.post("kelola/berita/", data);

    return response.data;
  },

  async editBerita(id, data) {
    const response = await api.patch(`kelola/berita/${id}/`, data);

    return response.data;
  },

  async hapusBerita(id) {
    await api.delete(`kelola/berita/${id}/`);
  },

  // ==========================
  // KELOLA PESAN
  // ==========================

  async getPesan() {
    const response = await api.get("kelola/pesan/");

    return response.data;
  },

  async getDetailPesan(id) {
    const response = await api.get(`kelola/pesan/${id}/`);

    return response.data;
  },

  async tandaiDibaca(id) {
    const response = await api.patch(`kelola/pesan/${id}/baca/`);

    return response.data;
  },
};
