interface ProdutoFiltersProps {
  busca: string
  categoria: string
  categorias: string[]
  onBuscaChange: (valor: string) => void
  onCategoriaChange: (valor: string) => void
}

export default function ProdutoFilters({
  busca,
  categoria,
  categorias,
  onBuscaChange,
  onCategoriaChange,
}: ProdutoFiltersProps) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Buscar por nome..."
        value={busca}
        onChange={(e) => onBuscaChange(e.target.value)}
        aria-label="Buscar por nome"
      />
      <select
        value={categoria}
        onChange={(e) => onCategoriaChange(e.target.value)}
        aria-label="Filtrar por categoria"
      >
        <option value="">Todas as categorias</option>
        {categorias.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  )
}
