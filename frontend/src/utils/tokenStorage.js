const ACCESS_KEY = "smk_access_token";
const REFRESH_KEY = "smk_refresh_token";

export const tokenStorage = {
  getAccess() {
    return sessionStorage.getItem(ACCESS_KEY);
  },

  getRefresh() {
    return sessionStorage.getItem(REFRESH_KEY);
  },

  setTokens(access, refresh) {
    sessionStorage.setItem(ACCESS_KEY, access);

    if (refresh) {
      sessionStorage.setItem(REFRESH_KEY, refresh);
    }
  },

  clearTokens() {
    sessionStorage.removeItem(ACCESS_KEY);
    sessionStorage.removeItem(REFRESH_KEY);
  },

  hasTokens() {
    return Boolean(this.getAccess() && this.getRefresh());
  },
};
