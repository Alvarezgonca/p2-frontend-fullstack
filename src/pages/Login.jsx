import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { mensagemDoErro } from '../services/api';

export default function Login() {
  const { entrar, cadastrarEEntrar } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    setErro('');
    setEnviando(true);
    try {
      if (modoCadastro) {
        await cadastrarEEntrar({ nome, email, senha });
        toast.sucesso('Conta criada! Bem-vindo(a).');
      } else {
        await entrar(email, senha);
        toast.sucesso('Login realizado com sucesso.');
      }
      navigate('/', { replace: true });
    } catch (falha) {
      setErro(mensagemDoErro(falha, 'Nao foi possivel autenticar.'));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-marca-700 to-marca-500 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-6 text-center">
          <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-marca-500 text-xl font-bold text-white">
            G
          </span>
          <h1 className="text-xl font-bold">Garagem & Estilo</h1>
          <p className="text-sm text-slate-500">
            {modoCadastro ? 'Crie sua conta para comecar.' : 'Entre para acessar o painel.'}
          </p>
        </div>

        {erro && (
          <div className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700" role="alert">
            {erro}
          </div>
        )}

        <form onSubmit={enviar} className="space-y-4">
          {modoCadastro && (
            <div>
              <label className="rotulo" htmlFor="nome">
                Nome
              </label>
              <input
                id="nome"
                className="campo"
                value={nome}
                onChange={(evento) => setNome(evento.target.value)}
                required
                minLength={2}
              />
            </div>
          )}
          <div>
            <label className="rotulo" htmlFor="email">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              className="campo"
              value={email}
              onChange={(evento) => setEmail(evento.target.value)}
              required
            />
          </div>
          <div>
            <label className="rotulo" htmlFor="senha">
              Senha
            </label>
            <input
              id="senha"
              type="password"
              className="campo"
              value={senha}
              onChange={(evento) => setSenha(evento.target.value)}
              required
              minLength={6}
            />
          </div>

          <button type="submit" className="btn-primario w-full" disabled={enviando}>
            {enviando ? 'Aguarde...' : modoCadastro ? 'Cadastrar e entrar' : 'Entrar'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          {modoCadastro ? 'Ja tem conta?' : 'Ainda nao tem conta?'}{' '}
          <button
            type="button"
            className="font-semibold text-marca-600 hover:underline"
            onClick={() => {
              setModoCadastro((modo) => !modo);
              setErro('');
            }}
          >
            {modoCadastro ? 'Fazer login' : 'Criar conta'}
          </button>
        </p>
      </div>
    </div>
  );
}
