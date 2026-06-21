import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext.jsx';

const cards = [
  { chave: 'carros', titulo: 'Carros', endpoint: '/carros', para: '/carros', cor: 'bg-marca-500' },
  { chave: 'motos', titulo: 'Motos', endpoint: '/motos', para: '/motos', cor: 'bg-emerald-500' },
  {
    chave: 'marcas',
    titulo: 'Marcas de roupa',
    endpoint: '/marcas-roupa',
    para: '/marcas-roupa',
    cor: 'bg-amber-500',
  },
  {
    chave: 'usuarios',
    titulo: 'Usuarios',
    endpoint: '/usuarios',
    para: '/usuarios',
    cor: 'bg-slate-700',
  },
];

export default function Painel() {
  const { usuario } = useAuth();
  const [contagens, setContagens] = useState({});
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;
    async function carregar() {
      try {
        const respostas = await Promise.all(cards.map((card) => api.get(card.endpoint)));
        if (!ativo) return;
        const totais = {};
        cards.forEach((card, indice) => {
          totais[card.chave] = respostas[indice].data.length;
        });
        setContagens(totais);
      } catch {
        // se algo falhar, os cards apenas ficam sem numero
      } finally {
        if (ativo) setCarregando(false);
      }
    }
    carregar();
    return () => {
      ativo = false;
    };
  }, []);

  return (
    <section>
      <h1 className="text-xl font-bold text-slate-800">Ola, {usuario?.nome}!</h1>
      <p className="mb-6 text-sm text-slate-500">
        Resumo do acervo cadastrado. Clique em um card para gerenciar.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.chave} to={card.para} className="cartao transition hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className={`h-10 w-10 rounded-lg ${card.cor}`} />
              <span className="text-3xl font-bold text-slate-800">
                {carregando ? '...' : (contagens[card.chave] ?? 0)}
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-slate-600">{card.titulo}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
