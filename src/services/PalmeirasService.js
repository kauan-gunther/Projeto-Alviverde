import { StorageService } from './StorageService';
export const PalmeirasService = {
  auth: {
    login(nome) {
      const sessao = { nome, logado: true, data: new Date().toLocaleDateString() };
      StorageService.set('sessao_mestre', sessao);
      return sessao;
    },
    logout() {
      StorageService.remove('sessao_mestre');
    },
    getSession() {
      return StorageService.get('sessao_mestre');
    }
  }
};
