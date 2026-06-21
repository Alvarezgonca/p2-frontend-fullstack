import RecursoCrud from '../components/RecursoCrud.jsx';

const moeda = (valor) =>
  valor || valor === 0
    ? Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    : '-';

export default function Motos() {
  return (
    <RecursoCrud
      titulo="Motos"
      descricao="Acervo de motos (banco NoSQL)."
      endpoint="/motos"
      campos={[
        { name: 'modelo', label: 'Modelo', type: 'text', required: true },
        { name: 'marca', label: 'Marca', type: 'text', required: true },
        { name: 'ano', label: 'Ano', type: 'number', required: true },
        { name: 'cilindradas', label: 'Cilindradas (cc)', type: 'number', required: true },
        { name: 'preco', label: 'Preco (R$)', type: 'number', required: true },
      ]}
      colunas={[
        { name: 'modelo', label: 'Modelo' },
        { name: 'marca', label: 'Marca' },
        { name: 'ano', label: 'Ano' },
        { name: 'cilindradas', label: 'Cilindradas' },
        { name: 'preco', label: 'Preco', formato: moeda },
      ]}
    />
  );
}
