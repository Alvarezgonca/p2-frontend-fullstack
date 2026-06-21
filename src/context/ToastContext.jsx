import { createContext, useCallback, useContext, useState } from 'react';

// Avisos rapidos de sucesso e erro no canto da tela.
const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [avisos, setAvisos] = useState([]);

  const remover = useCallback((id) => {
    setAvisos((lista) => lista.filter((aviso) => aviso.id !== id));
  }, []);

  const mostrar = useCallback(
    (texto, tipo) => {
      const id = `${Date.now()}-${Math.random()}`;
      setAvisos((lista) => [...lista, { id, texto, tipo }]);
      setTimeout(() => remover(id), 3500);
    },
    [remover],
  );

  const valor = {
    sucesso: (texto) => mostrar(texto, 'sucesso'),
    erro: (texto) => mostrar(texto, 'erro'),
  };

  return (
    <ToastContext.Provider value={valor}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2">
        {avisos.map((aviso) => (
          <div
            key={aviso.id}
            role="alert"
            className={`flex items-start justify-between gap-3 rounded-lg px-4 py-3 text-sm text-white shadow-lg ${
              aviso.tipo === 'erro' ? 'bg-red-600' : 'bg-emerald-600'
            }`}
          >
            <span>{aviso.texto}</span>
            <button
              type="button"
              onClick={() => remover(aviso.id)}
              className="text-white/80 hover:text-white"
              aria-label="Fechar aviso"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const contexto = useContext(ToastContext);
  if (!contexto) {
    throw new Error('useToast precisa estar dentro de um ToastProvider.');
  }
  return contexto;
}
