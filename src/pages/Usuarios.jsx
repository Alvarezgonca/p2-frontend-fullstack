import { useEffect, useState } from 'react';
import api, { mensagemDoErro } from '../services/api';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import Modal from '../components/Modal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';

const formInicial = { nome: '', email: '', senha: '', perfil: 'comum' };

export default function Usuarios() {
  const { admin, usuario: logado } = useAuth();
  const toast = useToast();

  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erroLista, setErroLista] = useState('');

  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(formInicial);
  const [salvando, setSalvando] = useState(false);

  const [removendo, setRemovendo] = useState(null);

  async function carregar() {
    setCarregando(true);
    setErroLista('');
    try {
      const { data } = await api.get('/usuarios');
      setUsuarios(data);
    } catch (erro) {
      setErroLista(mensagemDoErro(erro, 'Nao foi possivel carregar os usuarios.'));
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  function abrirCadastro() {
    setEditando(null);
    setForm(formInicial);
    setModalAberto(true);
  }

  function abrirEdicao(usuario) {
    setEditando(usuario);
    setForm({ nome: usuario.nome, email: usuario.email, senha: '', perfil: usuario.perfil });
    setModalAberto(true);
  }

  function aoDigitar(campo, valor) {
    setForm((atual) => ({ ...atual, [campo]: valor }));
  }

  async function salvar(evento) {
    evento.preventDefault();
    setSalvando(true);
    try {
      if (editando) {
        // Na edicao a senha so vai se foi preenchida.
        const payload = { nome: form.nome, email: form.email, perfil: form.perfil };
        if (form.senha) payload.senha = form.senha;
        await api.put(`/usuarios/${editando.id}`, payload);
        toast.sucesso('Usuario atualizado com sucesso.');
      } else {
        // Criar usuario usa a mesma rota de cadastro da autenticacao.
        await api.post('/auth/registrar', form);
        toast.sucesso('Usuario cadastrado com sucesso.');
      }
      setModalAberto(false);
      await carregar();
    } catch (erro) {
      toast.erro(mensagemDoErro(erro, 'Nao foi possivel salvar o usuario.'));
    } finally {
      setSalvando(false);
    }
  }

  async function confirmarRemocao() {
    const alvo = removendo;
    setRemovendo(null);
    try {
      await api.delete(`/usuarios/${alvo.id}`);
      toast.sucesso('Usuario removido.');
      await carregar();
    } catch (erro) {
      toast.erro(mensagemDoErro(erro, 'Nao foi possivel remover o usuario.'));
    }
  }

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Usuarios</h1>
          <p className="text-sm text-slate-500">
            Contas de acesso ao sistema (banco SQL). Remocao disponivel apenas para
            administradores.
          </p>
        </div>
        <button type="button" className="btn-primario" onClick={abrirCadastro}>
          + Novo usuario
        </button>
      </div>

      <div className="cartao overflow-x-auto p-0">
        {carregando ? (
          <p className="p-6 text-sm text-slate-500">Carregando...</p>
        ) : erroLista ? (
          <p className="p-6 text-sm text-red-600">{erroLista}</p>
        ) : usuarios.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">Nenhum usuario cadastrado.</p>
        ) : (
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Nome</th>
                <th className="px-4 py-3 font-semibold">E-mail</th>
                <th className="px-4 py-3 font-semibold">Perfil</th>
                <th className="px-4 py-3 text-right font-semibold">Acoes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {usuarios.map((usuario) => (
                <tr key={usuario.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-700">
                    {usuario.nome}
                    {usuario.id === logado?.id && (
                      <span className="ml-2 rounded bg-marca-100 px-2 py-0.5 text-xs text-marca-700">
                        voce
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{usuario.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-medium ${
                        usuario.perfil === 'admin'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {usuario.perfil}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        className="text-sm font-medium text-marca-600 hover:underline"
                        onClick={() => abrirEdicao(usuario)}
                      >
                        Editar
                      </button>
                      {admin && (
                        <button
                          type="button"
                          className="text-sm font-medium text-red-600 hover:underline"
                          onClick={() => setRemovendo(usuario)}
                        >
                          Remover
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal
        aberto={modalAberto}
        titulo={editando ? 'Editar usuario' : 'Novo usuario'}
        aoFechar={() => setModalAberto(false)}
      >
        <form onSubmit={salvar} className="space-y-3">
          <div>
            <label className="rotulo" htmlFor="u-nome">
              Nome <span className="text-red-500">*</span>
            </label>
            <input
              id="u-nome"
              className="campo"
              value={form.nome}
              onChange={(evento) => aoDigitar('nome', evento.target.value)}
              required
              minLength={2}
            />
          </div>
          <div>
            <label className="rotulo" htmlFor="u-email">
              E-mail <span className="text-red-500">*</span>
            </label>
            <input
              id="u-email"
              type="email"
              className="campo"
              value={form.email}
              onChange={(evento) => aoDigitar('email', evento.target.value)}
              required
            />
          </div>
          <div>
            <label className="rotulo" htmlFor="u-senha">
              Senha {editando ? '(deixe em branco para manter)' : <span className="text-red-500">*</span>}
            </label>
            <input
              id="u-senha"
              type="password"
              className="campo"
              value={form.senha}
              onChange={(evento) => aoDigitar('senha', evento.target.value)}
              required={!editando}
              minLength={6}
            />
          </div>
          <div>
            <label className="rotulo" htmlFor="u-perfil">
              Perfil
            </label>
            <select
              id="u-perfil"
              className="campo"
              value={form.perfil}
              onChange={(evento) => aoDigitar('perfil', evento.target.value)}
            >
              <option value="comum">comum</option>
              <option value="admin">admin</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className="btn-secundario" onClick={() => setModalAberto(false)}>
              Cancelar
            </button>
            <button type="submit" className="btn-primario" disabled={salvando}>
              {salvando ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        aberto={Boolean(removendo)}
        texto={`Remover o usuario "${removendo?.nome}"? Essa acao nao pode ser desfeita.`}
        aoConfirmar={confirmarRemocao}
        aoCancelar={() => setRemovendo(null)}
      />
    </section>
  );
}
