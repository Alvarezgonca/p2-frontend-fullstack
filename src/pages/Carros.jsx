import RecursoCrud from '../components/RecursoCrud.jsx';

const moeda = (valor) =>
  valor || valor === 0
    ? Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    : '-';

export default function Carros() {
  return (
    <RecursoCrud
      titulo="Carros"
      descricao="Acervo de carros (banco NoSQL)."
      endpoint="/carros"
      campos={[
        { name: 'modelo', label: 'Modelo', type: 'text', required: true },
        { name: 'marca', label: 'Marca', type: 'text', required: true },
        { name: 'ano', label: 'Ano', type: 'number', required: true },
        { name: 'preco', label: 'Preco (R$)', type: 'number', required: true },
        { name: 'cor', label: 'Cor', type: 'text' },
      ]}
      colunas={[
        { name: 'modelo', label: 'Modelo' },
        { name: 'marca', label: 'Marca' },
        { name: 'ano', label: 'Ano' },
        { name: 'cor', label: 'Cor' },
        { name: 'preco', label: 'Preco', formato: moeda },
      ]}
    />
  );
}
