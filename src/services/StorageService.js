export const StorageService = {
  saveUser(user) {
    localStorage.setItem(user.email, JSON.stringify(user));
  },
  getUser(email) {
    const data = localStorage.getItem(email);
    return data ? JSON.parse(data) : null;
  },
  setSession(user) {
    sessionStorage.setItem('palmeiras_sessao', JSON.stringify(user));
  },
  getSession() {
    const data = sessionStorage.getItem('palmeiras_sessao');
    return data ? JSON.parse(data) : null;
  },
  logout() {
    sessionStorage.removeItem('palmeiras_sessao');
  }
};
