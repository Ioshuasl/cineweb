import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {

    if (error.response) {
      console.error('Erro na resposta da API:', error.response.data);
    } else if (error.request) {
      console.error('Sem resposta do servidor. Verifique se o json-server está rodando.');
    } else {
      console.error('Erro ao configurar a requisição:', error.message);
    }
    
    return Promise.reject(error);
  }
);

export default api;