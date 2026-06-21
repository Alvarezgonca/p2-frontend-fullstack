import Modal from './Modal.jsx';

// Confirmacao antes de remover um registro.
export default function ConfirmDialog({ aberto, texto, aoConfirmar, aoCancelar }) {
  return (
    <Modal aberto={aberto} titulo="Confirmar remocao" aoFechar={aoCancelar}>
      <p className="text-sm text-slate-600">{texto}</p>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" className="btn-secundario" onClick={aoCancelar}>
          Cancelar
        </button>
        <button type="button" className="btn-perigo" onClick={aoConfirmar}>
          Remover
        </button>
      </div>
    </Modal>
  );
}
