import api from "./api";
import { tokenStorage } from "../utils/tokenStorage";

export const authService = {
  async login(username, password) {
    tokenStorage.clearTokens();

    const response = await api.post("auth/token/", {
      username,
      password,
    });

    const { access, refresh } = response.data;

    tokenStorage.setTokens(access, refresh);

    try {
      // Memastikan akun memiliki izin pengurus
      await api.get("kelola/berita/");

      return {
        username,
      };
    } catch (error) {
      tokenStorage.clearTokens();

      throw error;
    }
  },

  async checkSession() {
    if (!tokenStorage.hasTokens()) {
      return false;
    }

    try {
      await api.get("kelola/berita/");

      return true;
    } catch (error) {
      if ([400, 401, 403].includes(error.response?.status)) {
        tokenStorage.clearTokens();

        return false;
      }

      throw error;
    }
  },

  logout() {
    tokenStorage.clearTokens();
  },

  isAuthenticated() {
    return tokenStorage.hasTokens();
  },
};
