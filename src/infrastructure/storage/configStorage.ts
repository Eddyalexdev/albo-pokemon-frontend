const BASE_URL_KEY = 'pokemon_base_url';
const NICKNAME_KEY = 'pokemon_nickname';

export const configStorage = {
  getBaseUrl(): string | null {
    return localStorage.getItem(BASE_URL_KEY);
  },

  setBaseUrl(url: string): void {
    localStorage.setItem(BASE_URL_KEY, url);
  },

  getNickname(): string | null {
    return localStorage.getItem(NICKNAME_KEY);
  },

  setNickname(nickname: string): void {
    localStorage.setItem(NICKNAME_KEY, nickname);
  },

  clearNickname(): void {
    localStorage.removeItem(NICKNAME_KEY);
  },
};