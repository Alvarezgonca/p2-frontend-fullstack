import { useEffect, useMemo, useState } from 'react';
import api, { mensagemDoErro } from '../services/api';
import { useToast } from '../context/ToastContext.jsx';
import Modal from './Modal.jsx';
import ConfirmDialog from './ConfirmDialog.jsx';

// Tela de CRUD generica reaproveitada por carros, motos e marcas de roupa.
// Recebe a configuracao dos campos do formulario e das colunas da tabela.
export default function RecursoCrud({ titulo, descricao, endpoint, campos, colunas }) {
  const toast = useToast();

  const [itens, setItens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erroLista, setErroLista] = useState('');

  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({});
  const [salvando, setSalvando] = useState(false);

  const [removendo, setRemovendo] = useState(null);

  const formVazio = useMemo(() => {
    const base = {};
    campos.forEach((campo) => {
      base[campo.name] = '';
    });
    return base;
  }, [campos]);

  async function carregar() {
    setCarregando(true);
    setErroLista('');
    try {
      const { data } = await api.get(endpoint);
      setItens(data);
    } catch (erro) {
      setErroLista(mensagemDoErro(erro, 'Nao foi possivel carregar os dados.'));
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint]);

  function abrirCadastro() {
    setEditando(null);
    setForm(formVazio);
    setModalAberto(true);
  }

  function abrirEdicao(item) {
    setEditando(item);
    const preenchido = {};
    campos.forEach((campo) => {
      preenchido[campo.name] = item[campo.name] ?? '';
    });
    setForm(preenchido);
    setModalAberto(true);
  }

  function aoDigitar(nome, valor) {
    setForm((atual) => ({ ...atual, [nome]: valor }));
  }

  // Converte numeros e ignora campos opcionais vazios antes de enviar.
  function montarPayload() {
    const payload = {};
    campos.forEach((campo) => {
      const valor = form[campo.name];
      if (valor === '' || valor === null || valor === undefined) {
        if (campo.required) payload[campo.name] = valor;
        return;
      }
      payload[campo.name] = campo.type === 'number' ? Number(valor) : valor;
    });
    return payload;
  }

  async function salvar(evento) {
    evento.preventDefault();
    setSalvando(true);
    try {
      if (editando) {
        await api.put(`${endpoint}/${editando._id}`, montarPayload());
        toast.sucesso('Registro atualizado com sucesso.');
      } else {
        await api.post(endpoint, montarPayload());
        toast.sucesso('Registro cadastrado com sucesso.');
      }
      setModalAberto(false);
      await carregar();
    } catch (erro) {
      toast.erro(mensagemDoErro(erro, 'Nao foi possivel salvar o registro.'));
    } finally {
      setSalvando(false);
    }
  }

  async function confirmarRemocao() {
    const alvo = removendo;
    setRemovendo(null);
    try {
      await api.delete(`${endpoint}/${alvo._id}`);
      toast.sucesso('Registro removido.');
      await carregar();
    } catch (erro) {
      toast.erro(mensagemDoErro(erro, 'Nao foi possivel remover o registro.'));
    }
  }

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800">{titulo}</h1>
          {descricao && <p className="text-sm text-slate-500">{descricao}</p>}
        </div>
        <button type="button" className="btn-primario" onClick={abrirCadastro}>
          + Novo
        </button>
      </div>

      <div className="cartao overflow-x-auto p-0">
        {carregando ? (
          <p className="p-6 text-sm text-slate-500">Carregando...</p>
        ) : erroLista ? (
          <p className="p-6 text-sm text-red-600">{erroLista}</p>
        ) : itens.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">Nenhum registro cadastrado ainda.</p>
        ) : (
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {colunas.map((coluna) => (
                  <th key={coluna.name} className="px-4 py-3 font-semibold">
                    {coluna.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right font-semibold">Acoes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {itens.map((item) => (
                <tr key={item._id} className="hover:bg-slate-50">
                  {colunas.map((coluna) => (
                    <td key={coluna.name} className="px-4 py-3 text-slate-700">
                      {coluna.formato ? coluna.formato(item[coluna.name]) : item[coluna.name] || '-'}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        className="text-sm font-medium text-marca-600 hover:underline"
                        onClick={() => abrirEdicao(item)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="text-sm font-medium text-red-600 hover:underline"
                        onClick={() => setRemovendo(item)}
                      >
                        Remover
                      </button>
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
        titulo={editando ? `Editar ${titulo}` : `Novo registro - ${titulo}`}
        aoFechar={() => setModalAberto(false)}
      >
        <form onSubmit={salvar} className="space-y-3">
          {campos.map((campo) => (
            <div key={campo.name}>
              <label className="rotulo" htmlFor={campo.name}>
                {campo.label}
                {campo.required && <span className="text-red-500"> *</span>}
              </label>
              <input
                id={campo.name}
                className="campo"
                type={campo.type === 'number' ? 'number' : 'text'}
                value={form[campo.name] ?? ''}
                required={campo.required}
                step={campo.type === 'number' ? 'any' : undefined}
                onChange={(evento) => aoDigitar(campo.name, evento.target.value)}
              />
            </div>
          ))}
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
        texto="Tem certeza que deseja remover este registro? Essa acao nao pode ser desfeita."
        aoConfirmar={confirmarRemocao}
        aoCancelar={() => setRemovendo(null)}
      />
    </section>
  );
}
