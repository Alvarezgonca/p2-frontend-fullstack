import { createContext, useContext, useState } from 'react';
import api from '../services/api';

// Guarda a sessao do usuario (token + dados) e expoe as acoes de login/logout.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const salvo = localStorage.getItem('usuario');
    return salvo ? JSON.parse(salvo) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  function salvarSessao(novoToken, dadosUsuario) {
    localStorage.setItem('token', novoToken);
    localStorage.setItem('usuario', JSON.stringify(dadosUsuario));
    setToken(novoToken);
    setUsuario(dadosUsuario);
  }

  async function entrar(email, senha) {
    const { data } = await api.post('/auth/login', { email, senha });
    salvarSessao(data.token, data.usuario);
    return data.usuario;
  }

  // Cadastra e ja entra com a conta recem-criada (melhor experiencia).
  async function cadastrarEEntrar({ nome, email, senha, perfil }) {
    await api.post('/auth/registrar', { nome, email, senha, perfil });
    return entrar(email, senha);
  }

  function sair() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setToken(null);
    setUsuario(null);
  }

  const valor = {
    usuario,
    token,
    autenticado: Boolean(token),
    admin: usuario?.perfil === 'admin',
    entrar,
    cadastrarEEntrar,
    sair,
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error('useAuth precisa estar dentro de um AuthProvider.');
  }
  return contexto;
}
