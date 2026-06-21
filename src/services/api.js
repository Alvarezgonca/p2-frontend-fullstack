import axios from 'axios';

// Cliente HTTP unico. A URL base vem da variavel de ambiente do Vite e, por
// padrao, usa o caminho relativo /api (que o nginx/Vite redireciona para a API).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

// Antes de cada requisicao, anexa o token JWT salvo no navegador.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Se a API responder 401 fora da tela de login, a sessao expirou: limpa e volta.
api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    const url = erro?.config?.url || '';
    const ehAuth = url.includes('/auth/login') || url.includes('/auth/registrar');
    if (erro?.response?.status === 401 && !ehAuth) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }
    return Promise.reject(erro);
  },
);

// Extrai uma mensagem legivel do erro vindo da API (campo "erro" ou "detalhes").
export function mensagemDoErro(erro, padrao = 'Nao foi possivel completar a acao.') {
  const dados = erro?.response?.data;
  if (dados?.detalhes?.length) return dados.detalhes.join(' ');
  return dados?.erro || padrao;
}

export default api;
