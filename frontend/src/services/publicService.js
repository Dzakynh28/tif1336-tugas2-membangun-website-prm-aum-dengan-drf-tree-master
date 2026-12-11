import api from "./api";

export const publicService = {
  getProfil: async () => {
    const response = await api.get("profil/");
    return response.data;
  },

  getPengurus: async () => {
    const response = await api.get("pengurus/");
    return response.data;
  },

  getLayanan: async () => {
    const response = await api.get("layanan/");
    return response.data;
  },

  getDetailLayanan: async (slug) => {
    const response = await api.get(`layanan/${slug}/`);
    return response.data;
  },

  getBerita: async (page = 1, search = "") => {
    const response = await api.get("berita/", {
      params: { page, search },
    });

    return response.data;
  },

  getDetailBerita: async (slug) => {
    const response = await api.get(`berita/${slug}/`);
    return response.data;
  },

  getAgenda: async (waktu = "") => {
    const response = await api.get("agenda/", {
      params: waktu ? { waktu } : {},
    });

    return response.data;
  },

  getTautan: async () => {
    const response = await api.get("tautan/");
    return response.data;
  },

  kirimPesan: async (data) => {
    const response = await api.post("pesan/", data);
    return response.data;
  },
};
