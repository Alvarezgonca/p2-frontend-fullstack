import RecursoCrud from '../components/RecursoCrud.jsx';

export default function MarcasRoupa() {
  return (
    <RecursoCrud
      titulo="Marcas de roupa"
      descricao="Cadastro de marcas de roupa (banco NoSQL)."
      endpoint="/marcas-roupa"
      campos={[
        { name: 'nome', label: 'Nome', type: 'text', required: true },
        { name: 'pais', label: 'Pais', type: 'text', required: true },
        { name: 'segmento', label: 'Segmento', type: 'text' },
        { name: 'fundadaEm', label: 'Fundada em (ano)', type: 'number' },
      ]}
      colunas={[
        { name: 'nome', label: 'Nome' },
        { name: 'pais', label: 'Pais' },
        { name: 'segmento', label: 'Segmento' },
        { name: 'fundadaEm', label: 'Fundada em' },
      ]}
    />
  );
}
