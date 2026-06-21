import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const links = [
  { para: '/', texto: 'Painel', fim: true },
  { para: '/carros', texto: 'Carros' },
  { para: '/motos', texto: 'Motos' },
  { para: '/marcas-roupa', texto: 'Marcas de roupa' },
  { para: '/usuarios', texto: 'Usuarios' },
];

export default function Layout() {
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();
  const [menuAberto, setMenuAberto] = useState(false);

  function aoSair() {
    sair();
    navigate('/login', { replace: true });
  }

  const estiloLink = ({ isActive }) =>
    `block rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive ? 'bg-marca-500 text-white' : 'text-slate-600 hover:bg-slate-100'
    }`;

  return (
    <div className="min-h-screen lg:flex">
      {/* Barra lateral (vira menu suspenso no celular). */}
      <aside
        className={`${
          menuAberto ? 'block' : 'hidden'
        } border-b border-slate-200 bg-white px-4 py-4 lg:block lg:w-64 lg:border-b-0 lg:border-r`}
      >
        <div className="mb-6 flex items-center gap-2 px-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-marca-500 font-bold text-white">
            G
          </span>
          <div>
            <p className="text-sm font-bold leading-tight">Garagem & Estilo</p>
            <p className="text-xs text-slate-400">Painel de gestao</p>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          {links.map((link) => (
            <NavLink
              key={link.para}
              to={link.para}
              end={link.fim}
              className={estiloLink}
              onClick={() => setMenuAberto(false)}
            >
              {link.texto}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex flex-1 flex-col">
        {/* Cabecalho com nome do usuario e botao sair. */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
          <button
            type="button"
            className="rounded-lg p-2 text-slate-500 ring-1 ring-slate-200 lg:hidden"
            onClick={() => setMenuAberto((aberto) => !aberto)}
            aria-label="Abrir menu"
          >
            ☰
          </button>

          <div className="ml-auto flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium leading-tight">{usuario?.nome}</p>
              <p className="text-xs text-slate-400">
                {usuario?.perfil === 'admin' ? 'Administrador' : 'Usuario'}
              </p>
            </div>
            <button type="button" onClick={aoSair} className="btn-secundario">
              Sair
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
