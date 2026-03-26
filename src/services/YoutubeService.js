import axios from 'axios';

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

if (!API_KEY) {
  console.warn("⚠️ A variável de ambiente VITE_YOUTUBE_API_KEY não está definida!");
}

const BASE_URL = 'https://www.googleapis.com/youtube/v3';

export const YoutubeService = {
  async buscarConteudo(query, pageToken = '') {
    try {
      const response = await axios.get(`${BASE_URL}/search`, {
        params: {
          part: 'snippet',
          q: query,
          maxResults: 50,
          type: 'video',
          pageToken,
          key: API_KEY
        }
      });

      return {
        items: response.data.items,
        nextPageToken: response.data.nextPageToken
      };
    } catch (error) {
      console.error("ERRO NA API DO GOOGLE:", error.response?.data || error.message);
      return { items: [], nextPageToken: null };
    }
  }
};
